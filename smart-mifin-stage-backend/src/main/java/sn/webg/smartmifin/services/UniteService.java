package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.entities.enums.TypeUnite;
import sn.webg.smartmifin.models.UniteDTO;

import java.io.PrintWriter;
import java.util.List;

public interface UniteService {
    UniteDTO create(UniteDTO structureDTO);
    UniteDTO update(UniteDTO structureDTO);
    UniteDTO read(Long id);
    void delete(Long id);
    Page<UniteDTO> readAll(
            Pageable pageable,
            String code,
            String nom,
            TypeUnite typeStructure,
            List<Long> idsToIgnore,
            List<TypeUnite> structureTypeList,
            String sortBy,
            Boolean ascending
    );

    UniteDTO read(String code);

    void importUnite(MultipartFile file);

    void exportUnite(PrintWriter writer, TypeUnite typeStructre);
}
