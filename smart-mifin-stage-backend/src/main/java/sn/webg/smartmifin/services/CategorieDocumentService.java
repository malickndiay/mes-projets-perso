package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.entities.enums.CategoryDocument;
import sn.webg.smartmifin.models.CategorieDocumentDTO;

public interface CategorieDocumentService {
    CategorieDocumentDTO create(CategorieDocumentDTO categorieDocumentDTO);
    CategorieDocumentDTO update(CategorieDocumentDTO categorieDocumentDTO);
    CategorieDocumentDTO read(Long docId);
    void delete(Long docId);
    Page<CategorieDocumentDTO> readAll(Pageable pageable, CategoryDocument categoryDocument);
}
