package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.DocumentEntity;
import sn.webg.smartmifin.entities.LabelEntity;
import sn.webg.smartmifin.models.DocumentDTO;

import java.util.Objects;


@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface DocumentMapper extends EntityMapper<DocumentDTO, DocumentEntity> {

    @Override
    @Mapping(target = "documentType", source = "documentTypeId", qualifiedByName = "getDocumentType")
    DocumentEntity asEntity(DocumentDTO dto);

    @Named("getDocumentType")
    default LabelEntity getDocumentType(Long documentTypeId) {
        if(Objects.nonNull(documentTypeId)) {
            return LabelEntity.builder().id(documentTypeId).build();
        }
        return null;
    }

}
