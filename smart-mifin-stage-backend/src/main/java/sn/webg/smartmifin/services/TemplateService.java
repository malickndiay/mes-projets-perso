package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import sn.webg.smartmifin.entities.enums.CategorieAlerte;
import sn.webg.smartmifin.entities.enums.Priority;
import sn.webg.smartmifin.entities.enums.TypeAlerte;
import sn.webg.smartmifin.models.TemplateDto;

import java.util.Set;


public interface TemplateService {
    TemplateDto create(TemplateDto templateDto);
    TemplateDto update(TemplateDto templateDto);
    TemplateDto read(Long id);
    void delete(Long id);
    Page<TemplateDto> readAll(Pageable pageable, String libelle,CategorieAlerte categorieAlerte, TypeAlerte typeAlerte , Priority priority);

    Set<TypeAlerte> readAlertTypes(CategorieAlerte categorieAlerte);

    Set<CategorieAlerte> readAllCategorieAlerte();
}
