package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.ConfigFonctionToUniteEntity;
import sn.webg.smartmifin.entities.LabelEntity;
import sn.webg.smartmifin.entities.OrganigrammeEntity;
import sn.webg.smartmifin.models.ConfigFonctionToUniteDTO;

import java.util.Objects;


@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface ConfigFonctionToUniteMapper extends EntityMapper<ConfigFonctionToUniteDTO, ConfigFonctionToUniteEntity> {
    @Mapping(target = "unite", source = "uniteId",qualifiedByName ="getUnite")
    @Mapping(target = "fonction", source = "fonctionId",qualifiedByName ="getFonction")
    ConfigFonctionToUniteEntity asEntity(ConfigFonctionToUniteDTO configFonctionToUniteDTO);

    @Named("getUnite")
    default OrganigrammeEntity getUnite(Long uniteId) {
        if(Objects.nonNull(uniteId)) {
            return OrganigrammeEntity.builder().id(uniteId).build();
        }
        return null;
    }
    @Named("getFonction")
    default LabelEntity getFonction(Long fonctionId) {
        if(Objects.nonNull(fonctionId)) {
            return LabelEntity.builder().id(fonctionId).build();
        }
        return null;
    }
}
