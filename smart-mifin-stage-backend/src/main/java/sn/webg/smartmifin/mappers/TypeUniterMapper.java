package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.TypeUniteEntity;
import sn.webg.smartmifin.models.TypeUniteDTO;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface TypeUniterMapper extends EntityMapper<TypeUniteDTO, TypeUniteEntity> {

}
