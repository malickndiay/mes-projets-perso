package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.entities.enums.StatutMessage;
import sn.webg.smartmifin.models.MessageDTO;

import java.util.Map;

public interface MessageService {

    MessageDTO create(MessageDTO dto);

    MessageDTO read(Long id);

    Page<MessageDTO> readAll(Map<String, String> searchParams, Pageable pageable);

    MessageDTO updateStatut(Long id, StatutMessage statut);

    MessageDTO repondre(Long id, String reponse);

    void delete(Long id);

    Long countByStatut(StatutMessage statut);
}
