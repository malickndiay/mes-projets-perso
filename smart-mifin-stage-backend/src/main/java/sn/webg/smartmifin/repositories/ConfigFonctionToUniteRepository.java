package sn.webg.smartmifin.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.ConfigFonctionToUniteEntity;

import java.util.List;

@Repository
public interface ConfigFonctionToUniteRepository extends JpaRepository<ConfigFonctionToUniteEntity, Long>, QuerydslPredicateExecutor<ConfigFonctionToUniteEntity> {
    @Query(value = "select fu.fu_linked_fonction from fonction_unite fu where fu.fu_position >= :position and fu.fu_linked_unite = :uniteId ", nativeQuery = true)
    List<Long> findSubFonctions(@Param("position") Long position, @Param("uniteId") Long uniteId);

    @Query(value = "select fu.fu_position from fonction_unite fu where fu.fu_linked_fonction = :fonctionId and fu.fu_linked_unite = :uniteId ", nativeQuery = true)
    Long findPosition(@Param("fonctionId") Long fonctionId, @Param("uniteId") Long uniteId);
}
