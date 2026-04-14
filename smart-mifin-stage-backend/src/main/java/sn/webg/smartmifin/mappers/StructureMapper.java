package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.LabelEntity;
import sn.webg.smartmifin.entities.StructureEntity;
import sn.webg.smartmifin.models.StructureDTO;

import java.util.Objects;


@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface StructureMapper extends EntityMapper<StructureDTO, StructureEntity> {
    @Mapping(target = "typeStructure", source = "typeStructureId",qualifiedByName ="getTypeStructure")
    StructureEntity asEntity(StructureDTO structureDTO);

    @Named("getTypeStructure")
    default LabelEntity getTypeStructure(Long typeStructure) {
        if(Objects.nonNull(typeStructure)) {
            return LabelEntity.builder().id(typeStructure).build();
        }
        return null;
    }
}
