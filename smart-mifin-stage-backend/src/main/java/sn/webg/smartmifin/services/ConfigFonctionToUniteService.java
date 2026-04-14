package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.models.ConfigFonctionToUniteDTO;

import java.util.Map;


public interface ConfigFonctionToUniteService {
    ConfigFonctionToUniteDTO create(ConfigFonctionToUniteDTO configFonctionToUniteDTO);
    ConfigFonctionToUniteDTO update(ConfigFonctionToUniteDTO configFonctionToUniteDTO);
    ConfigFonctionToUniteDTO read(Long id);
    void delete(Long id);
    Page<ConfigFonctionToUniteDTO> readAll(Map<String,String> searchParams, Pageable pageable);
}
