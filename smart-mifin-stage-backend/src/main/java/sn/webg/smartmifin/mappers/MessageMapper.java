package sn.webg.smartmifin.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;
import sn.webg.smartmifin.entities.MessageEntity;
import sn.webg.smartmifin.models.MessageDTO;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public abstract class MessageMapper implements EntityMapper<MessageDTO, MessageEntity> {

    @Override
    public abstract MessageEntity asEntity(MessageDTO dto);

    @Override
    public abstract MessageDTO asDto(MessageEntity entity);
}
