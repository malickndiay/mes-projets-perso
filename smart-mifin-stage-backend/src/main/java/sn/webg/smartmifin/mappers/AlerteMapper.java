package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.models.AlerteDTO;
import sn.webg.smartmifin.entities.AlerteEntity;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface AlerteMapper extends EntityMapper<AlerteDTO, AlerteEntity> {

}
