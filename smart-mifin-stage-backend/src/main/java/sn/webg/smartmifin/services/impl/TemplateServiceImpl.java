package sn.webg.smartmifin.services.impl;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.entities.QTemplateEntity;
import sn.webg.smartmifin.entities.TemplateEntity;
import sn.webg.smartmifin.entities.enums.CategorieAlerte;
import sn.webg.smartmifin.entities.enums.Priority;
import sn.webg.smartmifin.entities.enums.TypeAlerte;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.TemplateMapper;
import sn.webg.smartmifin.models.TemplateDto;
import sn.webg.smartmifin.repositories.TemplateRepository;
import sn.webg.smartmifin.services.TemplateService;
import sn.webg.smartmifin.tools.ActionType;

import java.text.MessageFormat;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
@Slf4j
public class TemplateServiceImpl implements TemplateService {
    private final TemplateRepository templateRepository;
    private final TemplateMapper templateMapper;

    String TEMPLATE_IDENTIFIER_NOT_FOUND_MESSAGE = "Invalide id template: {0}";

    @Override
    @Journal(actionType = ActionType.ADD_TEMPLATE)
    public TemplateDto create(TemplateDto templateDto) {
        var createdTemplate = templateRepository.save(templateMapper.asEntity(templateDto));
        log.info("createdTemplate ok id {}", createdTemplate.getId());
        log.trace("createdTemplate ok  {}", createdTemplate);
        return templateMapper.asDto(createdTemplate);
    }

    @Override
    @Journal(actionType = ActionType.UPDATE_TEMPLATE)
    public TemplateDto update(TemplateDto templateDto) {
        log.info("updatedTemplate ok id {}", templateDto.getId());
        if (!templateRepository.existsById(templateDto.getId())) {
            throw new ResourceNotFoundException(
                    MessageFormat.format(TEMPLATE_IDENTIFIER_NOT_FOUND_MESSAGE, templateDto.getId()));
        }
        var template = templateMapper.asEntity(templateDto);
        var updatedTemplate = templateRepository.save(template);
        log.info("updatedTemplate ok id {}", updatedTemplate.getId());
        log.trace("updatedTemplate ok  {}", updatedTemplate);
        return templateMapper.asDto(updatedTemplate);
    }

    @Override
    @Journal(actionType = ActionType.READ_TEMPLATE)
    public TemplateDto read(Long id) {
        var template = templateRepository.findById(id)
                .map(templateMapper::asDto)
                .orElseThrow(() -> new ResourceNotFoundException(
                        MessageFormat.format(TEMPLATE_IDENTIFIER_NOT_FOUND_MESSAGE, id)));
        log.info("read template end ok - Id: {}", id);
        log.trace("read template end ok - template: {}", template);
        return template;
    }

    @Override
    @Journal(actionType = ActionType.DELETE_TEMPLATE)
    public void delete(Long id) {
        if (!templateRepository.existsById(id)) {
            throw new ResourceNotFoundException(MessageFormat.format(TEMPLATE_IDENTIFIER_NOT_FOUND_MESSAGE, id));
        }
        templateRepository.deleteById(id);
        log.info("delete template ok id {}", id);
    }

    @Override
    @Journal(actionType = ActionType.READ_TEMPLATE)
    public Page<TemplateDto> readAll(Pageable pageable, String libelle, CategorieAlerte categorieAlerte,
            TypeAlerte typeAlerte, Priority priority) {
        var template = templateRepository.readAllByFilters(pageable, libelle, categorieAlerte, typeAlerte, priority)
                .map(templateMapper::asDto);
        log.trace("list template get ok {}", template);
        return template;
    }

    @Override
    // @Journal(actionType = ActionType.READ_TEMPLATE)
    public Set<TypeAlerte> readAlertTypes(CategorieAlerte categorieAlerte) {
        if (categorieAlerte == null) {
            var addedTypes = ((List<TemplateEntity>) templateRepository.findAll())
                    .stream()
                    .map(TemplateEntity::getTypeAlerte)
                    .collect(Collectors.toList());
            return TypeAlerte.getAllTypesAlerte().stream()
                    .filter(alertType -> (addedTypes.stream().noneMatch(alertType::equals)))
                    .collect(Collectors.toSet());
        }

        var addedTypes = ((List<TemplateEntity>) templateRepository
                .findAll(QTemplateEntity.templateEntity.categorieAlerte.eq(categorieAlerte)))
                .stream()
                .map(TemplateEntity::getTypeAlerte)
                .collect(Collectors.toList());
        return TypeAlerte.getAllTypesAlerte(categorieAlerte).stream()
                .filter(alertType -> (addedTypes.stream().noneMatch(alertType::equals)))
                .collect(Collectors.toSet());
    }

    @Override
    public Set<CategorieAlerte> readAllCategorieAlerte() {
        return CategorieAlerte.getAllCategorieAlerte();
    }
}
