package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.UniteEntity;
import sn.webg.smartmifin.entities.enums.TypeUnite;
import sn.webg.smartmifin.models.UniteDTO;
import sn.webg.smartmifin.services.modelExcel.UniteExcelDTO;

import java.util.Objects;


@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface UniteMapper extends EntityMapper<UniteDTO, UniteEntity> {

    UniteEntity asEntity(UniteExcelDTO dto);

    @Mapping(target = "tutelle", source = "tutelleId",qualifiedByName ="tutelleConstruct")
    UniteEntity asEntity(UniteDTO dto);

    @Mapping(source = "tutelle.id", target = "tutelleId")
    UniteDTO asDto(UniteEntity structureEntity);


    @Named("tutelleConstruct")
    default UniteEntity builtTutele(Long tutelleId) {
        if(Objects.nonNull(tutelleId)){
            return UniteEntity.builder().id(tutelleId).build();
        }
        return null;
    }

    @Named("mapByTypeUnite")
    default TypeUnite mapByTypeUnite(String typeStructure) {
       return TypeUnite.valueOf(typeStructure);
    }

    UniteExcelDTO asExcelDto(UniteEntity entity);


}
