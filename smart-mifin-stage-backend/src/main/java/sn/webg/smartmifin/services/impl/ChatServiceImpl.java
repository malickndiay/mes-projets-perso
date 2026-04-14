package sn.webg.smartmifin.services.impl;

import com.querydsl.core.BooleanBuilder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.entities.ChatMessageEntity;
import sn.webg.smartmifin.entities.ChatSessionEntity;
import sn.webg.smartmifin.entities.QChatSessionEntity;
import sn.webg.smartmifin.entities.enums.StatutChatSession;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.ChatMessageMapper;
import sn.webg.smartmifin.mappers.ChatSessionMapper;
import sn.webg.smartmifin.models.ChatMessageDTO;
import sn.webg.smartmifin.models.ChatSessionDTO;
import sn.webg.smartmifin.repositories.ChatMessageRepository;
import sn.webg.smartmifin.repositories.ChatSessionRepository;
import sn.webg.smartmifin.services.ChatService;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class ChatServiceImpl implements ChatService {

    private final ChatSessionRepository sessionRepository;
    private final ChatMessageRepository messageRepository;
    private final ChatSessionMapper sessionMapper;
    private final ChatMessageMapper messageMapper;

    @Override
    public ChatSessionDTO createSession(ChatSessionDTO dto) {
        ChatSessionEntity entity = sessionMapper.asEntity(dto);
        entity.setStatut(StatutChatSession.OUVERT);
        entity.setMessagesNonLus(0);
        entity.setLastMessageAt(new Date());
        return sessionMapper.asDto(sessionRepository.save(entity));
    }

    @Override
    public ChatSessionDTO getSession(Long id) {
        ChatSessionEntity entity = sessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ChatSession", id));
        return sessionMapper.asDto(entity);
    }

    @Override
    public Page<ChatSessionDTO> getAllSessions(Map<String, String> searchParams, Pageable pageable) {
        BooleanBuilder booleanBuilder = new BooleanBuilder();
        QChatSessionEntity qEntity = QChatSessionEntity.chatSessionEntity;

        if (Objects.nonNull(searchParams)) {
            if (searchParams.containsKey("nomUtilisateur") && searchParams.get("nomUtilisateur") != null && !searchParams.get("nomUtilisateur").isBlank()) {
                booleanBuilder.and(qEntity.nomUtilisateur.containsIgnoreCase(searchParams.get("nomUtilisateur")));
            }
            if (searchParams.containsKey("statut") && searchParams.get("statut") != null && !searchParams.get("statut").isBlank()) {
                booleanBuilder.and(qEntity.statut.eq(StatutChatSession.valueOf(searchParams.get("statut"))));
            }
        }

        return sessionRepository.findAll(booleanBuilder, pageable).map(entity -> {
            ChatSessionDTO dto = sessionMapper.asDto(entity);
            dto.setMessages(null); // Don't load messages in list view for performance
            return dto;
        });
    }

    @Override
    public ChatSessionDTO updateStatutSession(Long id, StatutChatSession statut) {
        ChatSessionEntity entity = sessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ChatSession", id));
        entity.setStatut(statut);
        return sessionMapper.asDto(sessionRepository.save(entity));
    }

    @Override
    public ChatMessageDTO sendMessage(Long sessionId, ChatMessageDTO messageDTO) {
        ChatSessionEntity session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("ChatSession", sessionId));

        ChatMessageEntity message = messageMapper.asEntity(messageDTO);
        message.setSession(session);
        message.setLu(false);

        ChatMessageEntity saved = messageRepository.save(message);

        // Update session — incrémenter pour TOUT message (agent ou utilisateur)
        session.setLastMessageAt(new Date());
        session.setStatut(StatutChatSession.EN_COURS);
        session.setMessagesNonLus(session.getMessagesNonLus() == null ? 1 : session.getMessagesNonLus() + 1);
        sessionRepository.save(session);

        return messageMapper.asDto(saved);
    }

    @Override
    public List<ChatMessageDTO> getMessages(Long sessionId) {
        return messageRepository.findBySessionIdOrderByCreatedDateAsc(sessionId)
                .stream()
                .map(messageMapper::asDto)
                .collect(Collectors.toList());
    }

    @Override
    public void markMessagesAsRead(Long sessionId, String callerLogin) {
        ChatSessionEntity session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("ChatSession", sessionId));

        // Marquer comme lus UNIQUEMENT les messages envoyés par d'autres (pas les miens)
        List<ChatMessageEntity> messages = messageRepository.findBySessionIdOrderByCreatedDateAsc(sessionId);
        boolean changed = false;
        for (ChatMessageEntity msg : messages) {
            if (!callerLogin.equals(msg.getExpediteurNom()) && !Boolean.TRUE.equals(msg.getLu())) {
                msg.setLu(true);
                changed = true;
            }
        }
        if (changed) {
            messageRepository.saveAll(messages);
        }

        // Recalculer messagesNonLus : compter les messages non lus envoyés par d'autres
        long unread = messages.stream()
                .filter(m -> !callerLogin.equals(m.getExpediteurNom()) && !Boolean.TRUE.equals(m.getLu()))
                .count();
        session.setMessagesNonLus((int) unread);
        sessionRepository.save(session);
    }

    @Override
    public void deleteSession(Long id) {
        sessionRepository.deleteById(id);
    }

    @Override
    public Long countSessionsByStatut(StatutChatSession statut) {
        return sessionRepository.countByStatut(statut);
    }

    @Override
    public Long countUnreadForCurrentUser(String currentLogin) {
        return messageRepository.countUnreadMessagesForUser(currentLogin);
    }
}
