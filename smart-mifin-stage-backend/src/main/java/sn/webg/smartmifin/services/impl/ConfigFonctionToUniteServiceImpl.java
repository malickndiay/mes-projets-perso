package sn.webg.smartmifin.services.impl;

import com.querydsl.core.BooleanBuilder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.entities.QConfigFonctionToUniteEntity;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.ConfigFonctionToUniteMapper;
import sn.webg.smartmifin.models.ConfigFonctionToUniteDTO;
import sn.webg.smartmifin.repositories.ConfigFonctionToUniteRepository;
import sn.webg.smartmifin.services.ConfigFonctionToUniteService;

import java.util.Map;
import java.util.Objects;


@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class ConfigFonctionToUniteServiceImpl implements ConfigFonctionToUniteService {
    private final ConfigFonctionToUniteRepository configFonctionToUniteRepository;
    private final ConfigFonctionToUniteMapper configFonctionToUniteMapper;

    @Override
    public ConfigFonctionToUniteDTO create(ConfigFonctionToUniteDTO configFonctionToUniteDTO) {
        var entity = configFonctionToUniteMapper.asEntity(configFonctionToUniteDTO);
        
        var savedEntity = configFonctionToUniteRepository.save(entity);

        log.info("configFonctionToUnite successfully added {}", savedEntity.getId());

        return configFonctionToUniteMapper.asDto(savedEntity);
    }

    @Override
    public ConfigFonctionToUniteDTO update(ConfigFonctionToUniteDTO configFonctionToUniteDTO) {
        var entity = configFonctionToUniteMapper.asEntity(configFonctionToUniteDTO);

        var updated = configFonctionToUniteMapper.asDto(configFonctionToUniteRepository.save(entity));

        log.info("configFonctionToUnite successfully updated {} ", updated.getId());

        return updated;
    }

    @Override
    public ConfigFonctionToUniteDTO read(Long id) {
        var entity = configFonctionToUniteRepository
                .findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("configFonctionToUnite id n'existe pas", id));

        log.info("reading configFonctionToUnite id {}", id);

        return configFonctionToUniteMapper.asDto(entity);
    }

    @Override
    public void delete(Long id) {
        try {
            configFonctionToUniteRepository.deleteById(id);
            log.info("The configFonctionToUnite id {} is deleted", id);
        } catch (IllegalArgumentException ex) {
            log.info("The given id to delete must not be null");
        }
    }

    @Override
    public Page<ConfigFonctionToUniteDTO> readAll(Map<String,String> searchParams, Pageable pageable) {
        var booleanBuider = new BooleanBuilder();
        buildSearch(searchParams, booleanBuider);
        return configFonctionToUniteRepository
                .findAll(booleanBuider, pageable)
                .map(configFonctionToUniteMapper::asDto);
    }
    private void buildSearch(Map<String, String> searchParams, BooleanBuilder booleanBuilder) {
        var qEntity = QConfigFonctionToUniteEntity.configFonctionToUniteEntity;
        if (Objects.nonNull(searchParams)) {
            if (searchParams.containsKey("position"))
                booleanBuilder.and(qEntity.position.eq(Long.valueOf(searchParams.get("position"))));
            if (searchParams.containsKey("uniteId")) {
                booleanBuilder.and(qEntity.unite.id.eq(Long.valueOf(searchParams.get("uniteId"))));
            }
            if (searchParams.containsKey("FonctionId")) {
                booleanBuilder.and(qEntity.fonction.id.eq(Long.valueOf(searchParams.get("FonctionId"))));
            }
        }
    }
}
