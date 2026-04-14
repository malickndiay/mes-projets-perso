package sn.webg.smartmifin.services.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.entities.LabelEntity;
import sn.webg.smartmifin.entities.enums.ReferentielType;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.LabelMapper;
import sn.webg.smartmifin.models.LabelDTO;
import sn.webg.smartmifin.repositories.LabelRepository;
import sn.webg.smartmifin.services.DocumentService;
import sn.webg.smartmifin.services.LabelService;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.tools.ActionType;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class LabelServiceImpl implements LabelService {
    private final LabelRepository labelRepository;
    private final LabelMapper labelMapper;
    private final DocumentService documentService;

    @Override
    @Journal(actionType = ActionType.ADD_LABEL)
    public LabelDTO create(LabelDTO labelDTO) {
        var labelEntity = labelMapper.asEntity(labelDTO);
        applyTags(labelEntity, labelDTO.getTagIds());
        var label = labelRepository.save(labelEntity);

        log.info("label successfully added {}", label.getId());

        return labelMapper.asDto(label);
    }

    @Override
    @Journal(actionType = ActionType.UPDATE_LABEL)
    public LabelDTO update(LabelDTO labelDTO) {
        var label = labelMapper.asEntity(labelDTO);
        applyTags(label, labelDTO.getTagIds());

        var updatedLabel = labelMapper.asDto(labelRepository.save(label));

        log.info("label successfully updated {} ", updatedLabel.getId());

        return updatedLabel;
    }

    private void applyTags(LabelEntity entity, List<Long> tagIds) {
        if (tagIds != null) {
            entity.setTags(tagIds.stream()
                    .map(id -> LabelEntity.builder().id(id).build())
                    .collect(Collectors.toList()));
        }
    }

    @Override
    @Journal(actionType = ActionType.READ_LABEL)
    public LabelDTO read(Long labelId) {
        var label = labelRepository
                .findById(labelId)
                .orElseThrow(()-> new ResourceNotFoundException("Label", labelId));

        log.info("reading label id {}", labelId);

        return labelMapper.asDto(label);
    }

    @Override
    @Journal(actionType = ActionType.DELETE_LABEL)
    public void delete(Long labelId) {
        try {
            labelRepository.deleteById(labelId);
            log.info("The label id {} is deleted", labelId);
        } catch (IllegalArgumentException ex) {
            log.info("The given id to delete must not be null");
        }
    }

    @Override
    @Journal(actionType = ActionType.READ_LABEL)
    public Page<LabelDTO> readAll(Pageable pageable, ReferentielType referentielType, String label, String code, String sortDirection, String sortProperty, Long parentId) {
        return labelRepository
                .readByFiltering(pageable, referentielType, label, code, sortDirection, sortProperty, parentId)
                .map(labelMapper::asDto);
    }

    @Override
    public DownloadFile readImage(Long labelId) {
        var label = labelRepository.findById(labelId)
                .orElseThrow(() -> new ResourceNotFoundException("Label", labelId));

        if (label.getImageId() == null) {
            throw new ResourceNotFoundException("Image for label " + labelId + " not found");
        }

        return documentService.readFile(label.getImageId());
    }
}
