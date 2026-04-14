package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.ChatMessageEntity;
import sn.webg.smartmifin.models.ChatMessageDTO;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public abstract class ChatMessageMapper {

    @Mapping(source = "session.id", target = "sessionId")
    public abstract ChatMessageDTO asDto(ChatMessageEntity entity);

    @Mapping(target = "session", ignore = true)
    public abstract ChatMessageEntity asEntity(ChatMessageDTO dto);
}
