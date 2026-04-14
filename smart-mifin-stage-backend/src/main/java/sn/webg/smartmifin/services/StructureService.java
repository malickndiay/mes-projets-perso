package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.models.StructureDTO;

import java.util.Map;


public interface StructureService {
    StructureDTO create(StructureDTO structureDTO);
    StructureDTO update(StructureDTO structureDTO);
    StructureDTO read(Long id);
    void delete(Long id);
    Page<StructureDTO> readAll(Map<String,String> searchParams, Pageable pageable);
}
