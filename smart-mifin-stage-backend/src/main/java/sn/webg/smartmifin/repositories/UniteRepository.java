package sn.webg.smartmifin.repositories;

import com.querydsl.core.BooleanBuilder;
import org.apache.commons.lang3.StringUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.UniteEntity;
import sn.webg.smartmifin.entities.enums.TypeUnite;

import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;

@Repository
public interface UniteRepository extends JpaRepository<UniteEntity, Long>, QuerydslPredicateExecutor<UniteEntity> {
    Set<UniteEntity> findAllByIdIn(Set<Long> ids);
    Optional<UniteEntity> findByCode(String code);
    Optional<List<UniteEntity>> findByTypeUnite(TypeUnite typeStructure);
    default Page<UniteEntity> readAllByFiltering(Pageable pageable, String code, String nom
            , TypeUnite typeStructure, List<Long> idsToIgnore, List<TypeUnite> structureTypeList, String sortBy, Boolean ascending) {
        var booleanBuider = new BooleanBuilder();

        Sort sort = Sort.unsorted();

        if(StringUtils.isNotEmpty(sortBy)) {
            sort = Sort.by(sortBy);
        }

        if((Objects.nonNull(ascending))) {
            sort.ascending();
        }

        var pageRequest = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), sort);

        return findAll(booleanBuider, pageRequest);
    }
}
