package sn.webg.smartmifin.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.ChatSessionEntity;
import sn.webg.smartmifin.entities.enums.StatutChatSession;

@Repository
public interface ChatSessionRepository
        extends JpaRepository<ChatSessionEntity, Long>, QuerydslPredicateExecutor<ChatSessionEntity> {

    Long countByStatut(StatutChatSession statut);
}
