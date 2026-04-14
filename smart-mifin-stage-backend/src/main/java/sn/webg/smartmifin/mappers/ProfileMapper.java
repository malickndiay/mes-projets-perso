package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.ProfileEntity;
import sn.webg.smartmifin.models.ProfileDTO;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface ProfileMapper extends EntityMapper<ProfileDTO, ProfileEntity> {
}
