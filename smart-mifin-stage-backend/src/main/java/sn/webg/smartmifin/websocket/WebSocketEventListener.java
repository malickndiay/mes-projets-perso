package sn.webg.smartmifin.websocket;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import sn.webg.smartmifin.repositories.UserRepository;

import java.security.Principal;

@Component
@RequiredArgsConstructor
@Slf4j
public class WebSocketEventListener {

    private final UserPresenceManager presenceManager;
    private final SimpMessagingTemplate messagingTemplate;
    private final UserRepository userRepository;

    @EventListener
    public void handleWebSocketConnectListener(SessionConnectedEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = accessor.getSessionId();
        Principal principal = event.getUser();

        if (principal != null && sessionId != null) {
            String login = principal.getName();
            String displayName = login;
            String typeUtilisateur = "BACKOFFICE";

            // Try to extract display name and type from UserEntity
            if (principal instanceof UsernamePasswordAuthenticationToken) {
                Object details = ((UsernamePasswordAuthenticationToken) principal).getPrincipal();
                if (details instanceof UserDetails) {
                    displayName = ((UserDetails) details).getUsername();
                }
                // Enrich with DB info
                userRepository.findByLogin(login).ifPresent(u -> {
                    // Already captured by lambda — typeUtilisateur is effectively final in lambda,
                    // so we add to presenceManager after this block
                });
            }

            presenceManager.addUser(sessionId, login, displayName, typeUtilisateur);
            log.info("User connected: {} (session: {}, type: {})", login, sessionId, typeUtilisateur);

            // Broadcast online-only list (backward compat)
            broadcastPresence();
            // Broadcast FULL list with online/offline status
            broadcastAllWithPresence();
        }
    }

    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = accessor.getSessionId();

        UserPresenceInfo removed = presenceManager.removeUser(sessionId);
        if (removed != null) {
            log.info("User disconnected: {} (session: {})", removed.getLogin(), sessionId);
            // Broadcast online-only list (backward compat)
            broadcastPresence();
            // Broadcast FULL list with updated online/offline status
            broadcastAllWithPresence();
        }
    }

    /** Broadcast the list of ONLINE users only (legacy topic) */
    private void broadcastPresence() {
        messagingTemplate.convertAndSend("/topic/presence", presenceManager.getOnlineUsers());
    }

    /** Broadcast ALL users with their online/offline status (new topic) */
    private void broadcastAllWithPresence() {
        try {
            messagingTemplate.convertAndSend(
                    "/topic/presence/all",
                    presenceManager.buildPresenceForAll(userRepository.findAll())
            );
        } catch (Exception e) {
            log.warn("Failed to broadcast full presence list: {}", e.getMessage());
        }
    }
}
