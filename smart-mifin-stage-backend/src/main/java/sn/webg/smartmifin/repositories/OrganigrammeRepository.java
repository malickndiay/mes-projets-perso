package sn.webg.smartmifin.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.OrganigrammeEntity;

import java.util.List;
import java.util.Optional;


@Repository
public interface OrganigrammeRepository extends JpaRepository<OrganigrammeEntity, Long>, QuerydslPredicateExecutor<OrganigrammeEntity> {
    @Query(value = "select o.org_id from organigrammme o where o.organigramme_org_id = :uniteId", nativeQuery = true)
    List<Long> findUniteIds(@Param("uniteId") Long uniteId);

    @Query(value = "select o.org_id from organigrammme o", nativeQuery = true)
    List<Long> findAllUniteIds(@Param("uniteId") Long uniteId);

    @Query(value = "select o.org_id from organigrammme o where o.organigramme_org_id in :uniteIds", nativeQuery = true)
    List<Long> findUniteRatacheesIds(@Param("uniteIds") List<Long> uniteIds);

    @Query(value = "select MAX(o.org_niveau) from organigrammme o ", nativeQuery = true)
    Long findMaxNiveau();

    Optional<OrganigrammeEntity> findByCode(String code);

    List<OrganigrammeEntity> findByOrganigrammeId(Long parentId);
    List<OrganigrammeEntity> findByOrganigrammeIdAndNiveau(Long organigrammeId, Long niveau);

}
