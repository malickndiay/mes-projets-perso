package sn.webg.smartmifin.websocket;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import sn.webg.smartmifin.models.ChatMessageDTO;
import sn.webg.smartmifin.services.ChatService;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@Controller
@RequiredArgsConstructor
@Slf4j
public class ChatWebSocketController {

    private final ChatService chatService;
    private final SimpMessagingTemplate messagingTemplate;
    private final UserPresenceManager presenceManager;

    /**
     * Handle messages sent from client via STOMP to /app/chat/{sessionId}
     * Saves the message to DB and broadcasts it to /topic/chat/{sessionId}
     */
    @MessageMapping("/chat/{sessionId}")
    public void sendMessage(
            @DestinationVariable Long sessionId,
            @Payload ChatMessageDTO messageDTO,
            SimpMessageHeaderAccessor headerAccessor) {

        Principal principal = headerAccessor.getUser();
        String senderLogin = (principal != null) ? principal.getName() : "AGENT";

        // Set agent info if not provided
        if (messageDTO.getExpediteur() == null) {
            messageDTO.setExpediteur("AGENT");
        }
        if (messageDTO.getExpediteurNom() == null) {
            messageDTO.setExpediteurNom(senderLogin);
        }

        try {
            // Persist to DB
            ChatMessageDTO saved = chatService.sendMessage(sessionId, messageDTO);

            // Broadcast to all subscribers of this chat session
            messagingTemplate.convertAndSend("/topic/chat/" + sessionId, saved);

            // Also update the sessions list for all connected agents
            messagingTemplate.convertAndSend("/topic/chat/sessions/updated", sessionId);

            // Broadcast le compteur de messages non lus pour chaque agent en ligne (sauf l'expéditeur)
            for (UserPresenceInfo user : presenceManager.getOnlineUsers()) {
                if (!user.getLogin().equals(senderLogin)) {
                    Long unreadCount = chatService.countUnreadForCurrentUser(user.getLogin());
                    Map<String, Object> payload = new HashMap<>();
                    payload.put("login", user.getLogin());
                    payload.put("count", unreadCount);
                    messagingTemplate.convertAndSend("/topic/chat/unread-count", payload);
                }
            }

            log.debug("Message broadcast to /topic/chat/{} by {}", sessionId, senderLogin);
        } catch (Exception e) {
            log.error("Error processing chat message for session {}: {}", sessionId, e.getMessage());
        }
    }

    /**
     * Handle user typing indicators
     */
    @MessageMapping("/chat/{sessionId}/typing")
    public void typing(
            @DestinationVariable Long sessionId,
            @Payload TypingIndicator indicator,
            SimpMessageHeaderAccessor headerAccessor) {

        Principal principal = headerAccessor.getUser();
        if (principal != null) {
            indicator.setLogin(principal.getName());
        }
        messagingTemplate.convertAndSend("/topic/chat/" + sessionId + "/typing", indicator);
    }
}
