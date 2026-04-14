package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.JournalEntity;
import sn.webg.smartmifin.models.JournalDTO;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface JournalMapper extends EntityMapper<JournalDTO, JournalEntity> {

}
