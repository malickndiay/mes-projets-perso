package sn.webg.smartmifin.repositories;

import com.querydsl.core.BooleanBuilder;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.QStructureEntity;
import sn.webg.smartmifin.entities.StructureEntity;

import java.util.Map;
import java.util.Objects;

@Repository
public interface StructureRepository extends JpaRepository<StructureEntity, Long>, QuerydslPredicateExecutor<StructureEntity> {

    default Page<StructureEntity> readByFiltering(Map<String,String> searchParams, Pageable pageable) {
        var booleanBuilder = new BooleanBuilder();

        buildSearch(searchParams, booleanBuilder);
        var pageRequest = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), Sort.by(Sort.Direction.ASC,"libelle"));
        return findAll(booleanBuilder, pageRequest);
    }

    private void buildSearch(Map<String, String> searchParams,BooleanBuilder booleanBuilder){
        if (Objects.nonNull(searchParams)){
            var qEntity = QStructureEntity.structureEntity;
            if(searchParams.containsKey("code"))
                booleanBuilder.and(qEntity.code.containsIgnoreCase(searchParams.get("code")));
            if(searchParams.containsKey("libelle"))
                booleanBuilder.and(qEntity.libelle.containsIgnoreCase(searchParams.get("libelle")));
            if(searchParams.containsKey("pays"))
                booleanBuilder.and(qEntity.pays.containsIgnoreCase(searchParams.get("pays")));
            if(searchParams.containsKey("regions"))
                booleanBuilder.and(qEntity.regions.containsIgnoreCase(searchParams.get("regions")));
            if(searchParams.containsKey("ville"))
                booleanBuilder.and(qEntity.ville.containsIgnoreCase(searchParams.get("ville")));
            if(searchParams.containsKey("adresse"))
                booleanBuilder.and(qEntity.adresse.containsIgnoreCase(searchParams.get("adresse")));
            if(searchParams.containsKey("nomContact"))
                booleanBuilder.and(qEntity.nomContact.containsIgnoreCase(searchParams.get("nomContact")));
            if(searchParams.containsKey("email"))
                booleanBuilder.and(qEntity.email.containsIgnoreCase(searchParams.get("email")));
            if(searchParams.containsKey("fonctionContact"))
                booleanBuilder.and(qEntity.fonctionContact.containsIgnoreCase(searchParams.get("fonctionContact")));
            if(searchParams.containsKey("typeStructure"))
                booleanBuilder.and(qEntity.typeStructure.id.eq(Long.valueOf(searchParams.get("typeStructure"))));
            if(searchParams.containsKey("telephone"))
                booleanBuilder.and(qEntity.telephone.eq(Integer.valueOf("telephone")));

        }

    }
}
