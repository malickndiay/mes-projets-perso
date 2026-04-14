package sn.webg.smartmifin.services.impl;

import com.khoutech.openexcel.beans.ExcelBean;
import com.khoutech.openexcel.beans.ExcelBeanBuilder;
import com.khoutech.openexcel.models.ExcelContentType;
import com.khoutech.openexcel.services.WorkbookService;
import com.opencsv.CSVWriter;
import com.opencsv.bean.CsvBindByName;
import com.opencsv.bean.CsvBindByPosition;
import com.opencsv.bean.StatefulBeanToCsv;
import com.opencsv.bean.StatefulBeanToCsvBuilder;
import com.opencsv.exceptions.CsvDataTypeMismatchException;
import com.opencsv.exceptions.CsvRequiredFieldEmptyException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.entities.UniteEntity;
import sn.webg.smartmifin.entities.enums.TypeUnite;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.UniteMapper;
import sn.webg.smartmifin.models.UniteDTO;
import sn.webg.smartmifin.repositories.UniteRepository;
import sn.webg.smartmifin.services.UniteService;
import sn.webg.smartmifin.services.modelExcel.UniteExcelDTO;

import java.io.IOException;
import java.io.PrintWriter;
import java.security.InvalidParameterException;
import java.text.MessageFormat;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class UniteServiceImpl implements UniteService {
    private final UniteRepository uniteRepository;
    private final UniteMapper uniteMapper;
    private final WorkbookService workbookService;

    private final String UNITE_IDENTIFIER_NOT_FOUND_MESSAGE = "Invalide id unite: {}";

    @Override
    public UniteDTO create(UniteDTO uniteDTO) {
        var savedUnite = uniteRepository.save(uniteMapper.asEntity(uniteDTO));

        log.info("Unite successfully added {}", savedUnite);

        return uniteMapper.asDto(savedUnite);
    }

    @Override
    public UniteDTO update(UniteDTO uniteDTO) {
        if(!uniteRepository.existsById(uniteDTO.getId())){
            throw new ResourceNotFoundException(MessageFormat.format(UNITE_IDENTIFIER_NOT_FOUND_MESSAGE, uniteDTO.getId()));
        }

        var unite = uniteMapper.asEntity(uniteDTO);

        var updatedUnite = uniteMapper.asDto(uniteRepository.save(unite));

        log.info("Unite successfully updated {} ", updatedUnite.getId());

        return updatedUnite;
    }

    @Override
    public UniteDTO read(Long id) {
        var unite = uniteRepository
                .findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("Unite", id));

        log.info("reading unite id {}", id);

        return uniteMapper.asDto(unite);
    }

    @Override
    public void delete(Long id) {
        try {
            uniteRepository.deleteById(id);
            log.info("The unite id {} is deleted", id);
        } catch (IllegalArgumentException ex) {
            log.info("The given id to delete must not be null");
        }
    }

    @Override
    public Page<UniteDTO> readAll(Pageable pageable, String code, String nom, TypeUnite typeunite, List<Long> idsToIgnore, List<TypeUnite> uniteTypeList, String sortBy, Boolean ascending) {
        return uniteRepository
                .readAllByFiltering(pageable, code, nom, typeunite, idsToIgnore, uniteTypeList, sortBy, ascending)
                .map(uniteMapper::asDto);
    }

    @Override
    public UniteDTO read(String code) {
        var structure = uniteRepository
                .findByCode(code)
                .orElseThrow(()-> new ResourceNotFoundException("Aucune unite trouvée pour ce code", code));

        log.info("reading unite code {}", code);

        return uniteMapper.asDto(structure);
    }

    @Override
    public void importUnite(MultipartFile file) {
        try (Workbook workbook = workbookService.findWorkBook(file.getInputStream(), ExcelContentType.fromContentType(file.getContentType()))) {
            Sheet sheet = workbook.getSheetAt(0);
            ExcelBean<UniteExcelDTO> structureExcelDTOExcelBean = new ExcelBeanBuilder<>(sheet, UniteExcelDTO.class)
                    .skipLines(0)
                    .build();

            List<UniteExcelDTO> uniteExcelDTOS = structureExcelDTOExcelBean.parse();

            List<UniteEntity> unites = uniteExcelDTOS.stream()
                    .map(uniteMapper::asEntity)
                    .collect(Collectors.toList());

            uniteRepository.saveAll(unites);

            log.info("importStructure end ok");
            log.trace("importUnite end ok - projects: {}", unites);
        } catch (IOException e) {
            log.info("Exceptions handle import file =============== {0}", e);
            throw new InvalidParameterException(MessageFormat.format("Exceptions handle import file ", "Banner", "idexists"));
        }
    }

@Override
public void exportUnite(PrintWriter writer, TypeUnite typeUnite) {
    writer.append(Arrays.stream(UniteExcelDTO.class.getDeclaredFields())
            .filter(f -> Objects.nonNull(f.getAnnotation(CsvBindByPosition.class)) && Objects.nonNull(f.getAnnotation(CsvBindByName.class)))
            .sorted(Comparator.comparing(f -> f.getAnnotation(CsvBindByPosition.class).position()))
            .map(f -> f.getAnnotation(CsvBindByName.class).column())
            .collect(Collectors.joining(";"))).append("\n");
    StatefulBeanToCsv<UniteExcelDTO> beanToCsv = new StatefulBeanToCsvBuilder<UniteExcelDTO>(writer)
            .withSeparator(';')
            .withQuotechar(CSVWriter.DEFAULT_ESCAPE_CHARACTER)
            .build();
    Optional<List<UniteEntity>> optionalUnites = uniteRepository.findByTypeUnite(typeUnite);
    if (optionalUnites.isPresent()) {
        var unites = optionalUnites.get().stream()
                .map(uniteMapper::asExcelDto);
        try {
            beanToCsv.write(unites);
        } catch (CsvDataTypeMismatchException | CsvRequiredFieldEmptyException e) {
            log.error("Erreur d'exportation", e);
        }
    }


}
}
