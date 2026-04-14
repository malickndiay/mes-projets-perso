package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.entities.enums.StatutChatSession;
import sn.webg.smartmifin.models.ChatMessageDTO;
import sn.webg.smartmifin.models.ChatSessionDTO;

import java.util.List;
import java.util.Map;

public interface ChatService {

    ChatSessionDTO createSession(ChatSessionDTO dto);

    ChatSessionDTO getSession(Long id);

    Page<ChatSessionDTO> getAllSessions(Map<String, String> searchParams, Pageable pageable);

    ChatSessionDTO updateStatutSession(Long id, StatutChatSession statut);

    ChatMessageDTO sendMessage(Long sessionId, ChatMessageDTO messageDTO);

    List<ChatMessageDTO> getMessages(Long sessionId);

    /**
     * Marque comme lus uniquement les messages envoyés par d'autres (pas les miens).
     */
    void markMessagesAsRead(Long sessionId, String callerLogin);

    void deleteSession(Long id);

    Long countSessionsByStatut(StatutChatSession statut);

    /**
     * Compte le total de messages non lus pour l'utilisateur connecté
     * (messages envoyés par d'autres, non encore lus).
     */
    Long countUnreadForCurrentUser(String currentLogin);
}
