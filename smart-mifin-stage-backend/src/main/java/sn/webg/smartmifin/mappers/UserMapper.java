package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.AgentEntity;
import sn.webg.smartmifin.entities.ProfileEntity;
import sn.webg.smartmifin.entities.UserEntity;
import sn.webg.smartmifin.models.UserDTO;

import java.util.Objects;

@Mapper(unmappedTargetPolicy = ReportingPolicy.ERROR, componentModel = "spring", uses = {AgentMapper.class, UniteMapper.class, ProfileMapper.class})
public interface UserMapper extends EntityMapper<UserDTO, UserEntity> {

    @Override
    @Mapping(target = "agentId", ignore = true)
    @Mapping(target = "profileId", ignore = true)
    UserDTO asDto(UserEntity userEntity);

    @Override
    @Mapping(target = "agent", source = "userDTO", qualifiedByName = "agentId")
    @Mapping(target = "profile", source = "userDTO", qualifiedByName = "profileId")
    UserEntity asEntity(UserDTO userDTO);

   @Named("agentId")
    default AgentEntity agent(UserDTO userDTO) {
        if(Objects.nonNull(userDTO.getAgentId())){
            return AgentEntity.builder().id(userDTO.getAgentId()).build();
        }
        return null;
    }

    @Named("profileId")
    default ProfileEntity profile(UserDTO userDTO) {
        if(Objects.nonNull(userDTO.getProfileId())){
            return ProfileEntity.builder().id(userDTO.getProfileId()).build();
        }
        return null;
    }


}
