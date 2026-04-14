package sn.webg.smartmifin.mappers;

import org.mapstruct.*;
import sn.webg.smartmifin.entities.OrganigrammeEntity;
import sn.webg.smartmifin.entities.TypeUniteEntity;
import sn.webg.smartmifin.models.OrganigrammeDTO;

import java.util.Objects;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public abstract class OrganigrammeMapper implements EntityMapper<OrganigrammeDTO, OrganigrammeEntity> {

    @Override
    @Mapping(target = "typeUnite", source = "typeUniteId", qualifiedByName = "getTypeUnite")
     public abstract OrganigrammeEntity asEntity(OrganigrammeDTO dto);

    @Override
    @Mapping(target = "typeUniteId", source = "typeUnite.id")
    public abstract OrganigrammeDTO asDto(OrganigrammeEntity entity);

    @Named("getTypeUnite")
    protected TypeUniteEntity getTypeUnite(Long typeUniteId) {
        if (Objects.nonNull(typeUniteId)) {
            return TypeUniteEntity.builder().id(typeUniteId).build();
        }
        return null;
    }

}



