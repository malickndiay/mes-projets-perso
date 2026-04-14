package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.entities.enums.ReferentielType;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.models.LabelDTO;

public interface LabelService {
    LabelDTO create(LabelDTO label);
    LabelDTO update(LabelDTO labelDTO);
    LabelDTO read(Long labelId);
    void delete(Long labelId);
    Page<LabelDTO> readAll(Pageable pageable, ReferentielType referentielType, String label, String code, String sortDirection, String sortProperty, Long parentId);
    DownloadFile readImage(Long labelId);
}
