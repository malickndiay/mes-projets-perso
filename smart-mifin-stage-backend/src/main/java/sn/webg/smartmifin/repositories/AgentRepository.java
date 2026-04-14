package sn.webg.smartmifin.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.AgentEntity;

import java.util.List;
import java.util.Optional;

@Repository
public interface AgentRepository extends JpaRepository<AgentEntity, Long>, QuerydslPredicateExecutor<AgentEntity> {
    @Query(value = "select a.agt_id from agent a where a.agt_linked_unite in :uniteIds", nativeQuery = true)
    List<Long> findAutorizedAgentIdsToSubordonneesIndirect(@Param("uniteIds") List<Long> uniteIds);

    @Query(value = "select a.agt_id from agent a where a.agt_linked_unite in :uniteIds and a.agt_linked_fonction in :fonctionIds ", nativeQuery = true)
    List<Long> findAutorizedAgentIdsToSubordonneesDirect(@Param("uniteIds") List<Long> uniteIds, @Param("fonctionIds") List<Long> fonctionIds);

    //findByMatricule
    Optional<AgentEntity> findByMatricule(String matricule);
}
