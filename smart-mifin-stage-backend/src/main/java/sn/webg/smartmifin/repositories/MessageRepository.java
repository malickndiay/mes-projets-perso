package sn.webg.smartmifin.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.MessageEntity;
import sn.webg.smartmifin.entities.enums.StatutMessage;

@Repository
public interface MessageRepository
        extends JpaRepository<MessageEntity, Long>, QuerydslPredicateExecutor<MessageEntity> {

    Long countByStatut(StatutMessage statut);
}
