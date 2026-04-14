package sn.webg.smartmifin.mappers;

import org.mapstruct.AfterMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.LabelEntity;
import sn.webg.smartmifin.models.LabelDTO;

import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface LabelMapper extends EntityMapper<LabelDTO, LabelEntity> {
    @Mapping(target = "parent", source = "parentId", qualifiedByName = "getParent")
    @Mapping(target = "typeCompetence", source = "typeCompetenceId", qualifiedByName = "getTypeCompetence")
    @Mapping(target = "tags", ignore = true)
    LabelEntity asEntity(LabelDTO dto);

    @AfterMapping
    default void fillTagIds(LabelEntity entity, @MappingTarget LabelDTO dto) {
        List<LabelEntity> tags = entity.getTags();
        if (tags != null && !tags.isEmpty()) {
            dto.setTagIds(tags.stream().map(LabelEntity::getId).collect(Collectors.toList()));
        }
    }

    @Named("getTypeCompetence")
    default LabelEntity getTypeCompetence(Long typeCompetenceId) {
        if (Objects.nonNull(typeCompetenceId)) {
            return LabelEntity.builder().id(typeCompetenceId).build();
        }
        return null;
    }

    @Named("getParent")
    default LabelEntity get(Long parentId) {
        if (Objects.nonNull(parentId)) {
            return LabelEntity.builder().id(parentId).build();
        }
        return null;
    }

}
