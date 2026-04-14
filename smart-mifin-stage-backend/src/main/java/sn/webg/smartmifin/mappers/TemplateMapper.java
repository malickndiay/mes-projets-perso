package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.ProfileEntity;
import sn.webg.smartmifin.entities.TemplateEntity;
import sn.webg.smartmifin.entities.UserEntity;
import sn.webg.smartmifin.models.TemplateDto;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;


@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public interface TemplateMapper extends EntityMapper<TemplateDto, TemplateEntity> {

    @Mapping(target = "profiles", source = "profileIds", qualifiedByName = "setProfiles")
    @Mapping(target = "users", source = "userIds", qualifiedByName = "setUsers")
    TemplateEntity asEntity(TemplateDto dto);

    @Mapping(source = "users", target = "userIds", qualifiedByName = "getUserIds")
    TemplateDto asDto(TemplateEntity entity);

    @Named("setProfiles")
    default Set<ProfileEntity> setProfiles(Set<Long> profileIds) {
        Set<ProfileEntity> profiles = new HashSet<>();
        profileIds.forEach(profileId -> {
            profiles.add(ProfileEntity.builder().id(profileId).build());
        });
        return profiles;
    }

    @Named("setUsers")
    default Set<UserEntity> setUsers(Set<Long> userIds) {
        if (userIds == null) {
            return new HashSet<>();
        }
        return userIds.stream()
                .map(id -> UserEntity.builder().id(id).build())
                .collect(Collectors.toSet());
    }

    @Named("getUserIds")
    default Set<Long> getUserIds(Set<UserEntity> users) {
        if (users == null) {
            return new HashSet<>();
        }
        return users.stream()
                .map(UserEntity::getId)
                .collect(Collectors.toSet());
    }

}
