package sn.webg.smartmifin.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.TypeUniteEntity;

import java.util.Optional;


@Repository
public interface TypeUniteRepository extends JpaRepository<TypeUniteEntity, Long>, QuerydslPredicateExecutor<TypeUniteEntity> {
    Optional<TypeUniteEntity> findByCode(String code);
}
