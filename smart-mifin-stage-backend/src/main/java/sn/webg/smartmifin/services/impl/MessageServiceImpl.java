package sn.webg.smartmifin.services.impl;

import com.querydsl.core.BooleanBuilder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.entities.MessageEntity;
import sn.webg.smartmifin.entities.QMessageEntity;
import sn.webg.smartmifin.entities.enums.StatutMessage;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.MessageMapper;
import sn.webg.smartmifin.models.MessageDTO;
import sn.webg.smartmifin.repositories.MessageRepository;
import sn.webg.smartmifin.services.MessageService;

import java.util.Map;
import java.util.Objects;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class MessageServiceImpl implements MessageService {

    private final MessageRepository repository;
    private final MessageMapper mapper;

    @Override
    public MessageDTO create(MessageDTO dto) {
        MessageEntity entity = mapper.asEntity(dto);
        if (entity.getStatut() == null) {
            entity.setStatut(StatutMessage.NOUVEAU);
        }
        entity.setLu(false);
        return mapper.asDto(repository.save(entity));
    }

    @Override
    public MessageDTO read(Long id) {
        MessageEntity entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message", id));
        // Auto-mark as read when opened
        if (!Boolean.TRUE.equals(entity.getLu())) {
            entity.setLu(true);
            if (entity.getStatut() == StatutMessage.NOUVEAU) {
                entity.setStatut(StatutMessage.LU);
            }
            repository.save(entity);
        }
        return mapper.asDto(entity);
    }

    @Override
    public Page<MessageDTO> readAll(Map<String, String> searchParams, Pageable pageable) {
        BooleanBuilder booleanBuilder = new BooleanBuilder();
        QMessageEntity qEntity = QMessageEntity.messageEntity;

        if (Objects.nonNull(searchParams)) {
            if (searchParams.containsKey("nom") && searchParams.get("nom") != null && !searchParams.get("nom").isBlank()) {
                booleanBuilder.and(qEntity.nom.containsIgnoreCase(searchParams.get("nom")));
            }
            if (searchParams.containsKey("email") && searchParams.get("email") != null && !searchParams.get("email").isBlank()) {
                booleanBuilder.and(qEntity.email.containsIgnoreCase(searchParams.get("email")));
            }
            if (searchParams.containsKey("sujet") && searchParams.get("sujet") != null && !searchParams.get("sujet").isBlank()) {
                booleanBuilder.and(qEntity.sujet.containsIgnoreCase(searchParams.get("sujet")));
            }
            if (searchParams.containsKey("statut") && searchParams.get("statut") != null && !searchParams.get("statut").isBlank()) {
                booleanBuilder.and(qEntity.statut.eq(StatutMessage.valueOf(searchParams.get("statut"))));
            }
        }

        return repository.findAll(booleanBuilder, pageable).map(mapper::asDto);
    }

    @Override
    public MessageDTO updateStatut(Long id, StatutMessage statut) {
        MessageEntity entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message", id));
        entity.setStatut(statut);
        if (statut == StatutMessage.LU) {
            entity.setLu(true);
        }
        return mapper.asDto(repository.save(entity));
    }

    @Override
    public MessageDTO repondre(Long id, String reponse) {
        MessageEntity entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message", id));
        entity.setReponse(reponse);
        entity.setStatut(StatutMessage.REPONDU);
        entity.setLu(true);
        return mapper.asDto(repository.save(entity));
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }

    @Override
    public Long countByStatut(StatutMessage statut) {
        return repository.countByStatut(statut);
    }
}
