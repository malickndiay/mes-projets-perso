package sn.webg.smartmifin.repositories;

import com.querydsl.core.BooleanBuilder;
import org.apache.commons.lang3.StringUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import org.springframework.stereotype.Repository;
import sn.webg.smartmifin.entities.DocumentEntity;
import sn.webg.smartmifin.entities.QDocumentEntity;
import sn.webg.smartmifin.entities.enums.CategoryDocument;
import sn.webg.smartmifin.entities.enums.ReferentielType;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.List;
import java.util.Objects;

@Repository
public interface DocumentRepository extends JpaRepository<DocumentEntity, Long>, QuerydslPredicateExecutor<DocumentEntity> {


    default Page<DocumentEntity> readAllByFilters(Pageable pageable,String libelle, Long agentId, Long documentTypeId, String author,String categorieDocument, String date) throws ParseException {
        var booleanBuilder = new BooleanBuilder();

        if(StringUtils.isNotEmpty(libelle)){
            booleanBuilder.and(QDocumentEntity.documentEntity.libelle.containsIgnoreCase(libelle));
        }
        if(Objects.nonNull(documentTypeId)){
            booleanBuilder.and(QDocumentEntity.documentEntity.documentType.id.eq(documentTypeId));
        }
        if(StringUtils.isNotEmpty(author)) {
            booleanBuilder.and(QDocumentEntity.documentEntity.author.eq(author));
        }

        if(Objects.nonNull(categorieDocument)) {
            ReferentielType rfe = ReferentielType.valueOf(categorieDocument);
            booleanBuilder.and(QDocumentEntity.documentEntity.documentType.referentielType.eq(rfe));
        }

        if(Objects.nonNull(date)) {
            var formatStartDate = new SimpleDateFormat("yyyy-MM-dd").parse(date);

            booleanBuilder.and(QDocumentEntity.documentEntity.date.eq(formatStartDate));
        }
        return findAll(booleanBuilder, pageable);
    }

    List<DocumentEntity> findByCategoryAndCategoryId(CategoryDocument categoryDocument, Long categoryId);

    List<DocumentEntity> findByCategoryAndCategoryIdAndPrincipalTrue(CategoryDocument category, Long categoryId);
}
