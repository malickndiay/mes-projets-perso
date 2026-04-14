package sn.webg.smartmifin.services.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.StructureMapper;
import sn.webg.smartmifin.models.StructureDTO;
import sn.webg.smartmifin.repositories.StructureRepository;
import sn.webg.smartmifin.services.StructureService;
import sn.webg.smartmifin.tools.ActionType;

import java.util.Map;


@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class StructureServiceImpl implements StructureService {
    private final StructureRepository structureRepository;
    private final StructureMapper structureMapper;

    @Override
    @Journal(actionType = ActionType.ADD_STRUCTURE)
    public StructureDTO create(StructureDTO structureDTO) {
        var entity = structureMapper.asEntity(structureDTO);
        var savedEntity = structureRepository.save(entity);

        log.info("structure successfully added {}", savedEntity.getId());

        return structureMapper.asDto(savedEntity);
    }

    @Override
    @Journal(actionType = ActionType.UPDATE_STRUCTURE)
    public StructureDTO update(StructureDTO structureDTO) {
        var entity = structureMapper.asEntity(structureDTO);
        var updated = structureMapper.asDto(structureRepository.save(entity));

        log.info("structure successfully updated {} ", updated.getId());

        return updated;
    }

    @Override
    @Journal(actionType = ActionType.READ_STRUCTURE)
    public StructureDTO read(Long id) {
        var entity = structureRepository
                .findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("structure id n'existe pas", id));

        log.info("reading structure id {}", id);

        return structureMapper.asDto(entity);
    }

    @Override
    @Journal(actionType = ActionType.DELETE_STRUCTURE)
    public void delete(Long id) {
        try {
            structureRepository.deleteById(id);
            log.info("The structure id {} is deleted", id);
        } catch (IllegalArgumentException ex) {
            log.info("The given id to delete must not be null");
        }
    }

    @Override
    @Journal(actionType = ActionType.READ_STRUCTURE)
    public Page<StructureDTO> readAll(Map<String,String> searchParams, Pageable pageable) {
        return structureRepository
                .readByFiltering(searchParams, pageable)
                .map(structureMapper::asDto);
    }
}
