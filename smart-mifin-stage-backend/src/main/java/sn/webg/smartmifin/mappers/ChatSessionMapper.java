package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.ChatSessionEntity;
import sn.webg.smartmifin.models.ChatSessionDTO;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring",
        uses = {ChatMessageMapper.class})
public abstract class ChatSessionMapper {

    @Mapping(source = "messages", target = "messages")
    public abstract ChatSessionDTO asDto(ChatSessionEntity entity);

    @Mapping(target = "messages", ignore = true)
    public abstract ChatSessionEntity asEntity(ChatSessionDTO dto);
}
