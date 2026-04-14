package sn.webg.smartmifin.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.ChatMessageEntity;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessageEntity, Long> {

    List<ChatMessageEntity> findBySessionIdOrderByCreatedDateAsc(Long sessionId);

    Long countBySessionIdAndLuFalseAndExpediteurNom(Long sessionId, String expediteur);

    /**
     * Compte le nombre total de messages non lus envoyés par d'autres utilisateurs.
     * Utilisé pour le badge sidebar du chat.
     */
    @Query("SELECT COUNT(m) FROM ChatMessageEntity m WHERE m.lu = false AND m.expediteurNom <> :login")
    Long countUnreadMessagesForUser(@Param("login") String login);
}
