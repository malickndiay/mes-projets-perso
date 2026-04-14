package sn.webg.smartmifin.services.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.querydsl.core.BooleanBuilder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.io.FilenameUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.annotations.Journal;
import sn.webg.smartmifin.entities.DocumentEntity;
import sn.webg.smartmifin.entities.QDocumentEntity;
import sn.webg.smartmifin.entities.enums.CategoryDocument;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.mappers.DocumentMapper;
import sn.webg.smartmifin.models.DocumentDTO;
import sn.webg.smartmifin.models.DownloadFile;
import sn.webg.smartmifin.properties.DocumentProperties;
import sn.webg.smartmifin.repositories.DocumentRepository;
import sn.webg.smartmifin.services.DataStorageService;
import sn.webg.smartmifin.services.DocumentService;
import sn.webg.smartmifin.services.utils.DownloadFileUtils;
import sn.webg.smartmifin.tools.ActionType;

import java.io.IOException;
import java.nio.file.Paths;
import java.security.InvalidParameterException;
import java.text.MessageFormat;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class DocumentServiceImpl implements DocumentService {
    private final DocumentRepository documentRepository;
    private final DocumentMapper documentMapper;
    final DocumentProperties documentProperties;
    final DataStorageService dataStorageService;

    static final String FOLDER_NOT_FOUND_MESSAGE = "[Document] Not found Document {0}";

    static final String INVALID_EXTENSION_MESSAGE = "File: {0} does not match expected extension: {1}";

    static final String DOCUMENT_ROOT_DIRECTORY = "documents";

    static final String DOCUMENT = "document-";
    private final ObjectMapper objectMapper;

    private final String DOCUMENT_IDENTIFIER_NOT_FOUND_MESSAGE = "Invalide id document: {}";

    @Override
    @Transactional
    @Journal(actionType = ActionType.ADD_DOCUMENT)
    public DocumentDTO createDocument(MultipartFile file, String document) throws IOException {
        var documentDTO = objectMapper.readValue(document, DocumentDTO.class);
        var entity = documentMapper.asEntity(documentDTO);
        var createdDocument = documentRepository.save(entity);

        // Handle principal flag
        if (Boolean.TRUE.equals(createdDocument.getPrincipal())) {
            resetOtherPrincipal(createdDocument);
        }

        if (Objects.nonNull(file)) {
            addFile(createdDocument.getId(), file);
        }
        log.info("createdDocument end ok - create createdDocumentId: {}", createdDocument.getId());
        log.trace("createdDocument end ok - create createdDocument: {}", createdDocument);

        var savedDto = documentMapper.asDto(createdDocument);
        return savedDto;
    }

    @Override
    @Journal(actionType = ActionType.UPDATE_DOCUMENT)
    public DocumentDTO updateDocument(MultipartFile file, DocumentDTO documentDTO) {
        if (!documentRepository.existsById(documentDTO.getId())) {
            throw new ResourceNotFoundException(
                    MessageFormat.format(DOCUMENT_IDENTIFIER_NOT_FOUND_MESSAGE, documentDTO.getId()));
        }
        var documentEntity = documentMapper.asEntity(documentDTO);
        var path = documentRepository.findById(documentDTO.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Document not found"))
                .getPath();
        documentEntity.setPath(path);
        var updatedDocument = documentRepository.save(documentEntity);

        // Handle principal flag
        if (Boolean.TRUE.equals(updatedDocument.getPrincipal())) {
            resetOtherPrincipal(updatedDocument);
        }

        if (Objects.nonNull(file)) {
            addFile(updatedDocument.getId(), file);
        }

        log.info("updatedDocument end ok - updatedDocumentId: {}", updatedDocument.getId());
        log.trace("updatedDocument end ok - updatedDocument: {}", updatedDocument);

        return documentMapper.asDto(updatedDocument);
    }

    @Override
    @Journal(actionType = ActionType.READ_DOCUMENT)
    public DocumentDTO readDocument(Long id) {
        var document = documentRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document non retrouvé", id));

        log.info("readDocument end ok - Id: {}", id);
        log.trace("readDocument end ok - document: {}", document);

        return documentMapper.asDto(document);
    }

    @Override
    @Journal(actionType = ActionType.DELETE_DOCUMENT)
    public void deleteDocument(Long id) {

        var document = documentRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document non retrouvé", id));

        documentRepository.deleteById(id);
        log.info("deleteDocument ok id {}", id);
    }

    @Override
    @Journal(actionType = ActionType.READ_DOCUMENT)
    public Page<DocumentDTO> readAllDocument(Map<String, String> searchParams, Pageable pageable) {
        var booleanBuilder = new BooleanBuilder();
        buildSearch(searchParams, booleanBuilder);
        var pageRequest = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "id"));
        return documentRepository
                .findAll(booleanBuilder, pageRequest)
                .map(documentMapper::asDto);
    }

    @Override
    @Journal(actionType = ActionType.READ_DOCUMENT)
    public List<DocumentDTO> readAllByCategoryAndId(String category, Long categoryId) {
        log.info("Reading documents for category: {} and categoryId: {}", category, categoryId);
        CategoryDocument categoryDocument = CategoryDocument.valueOf(category);
        return documentRepository.findByCategoryAndCategoryId(categoryDocument, categoryId)
                .stream()
                .map(documentMapper::asDto)
                .collect(java.util.stream.Collectors.toList());
    }

    @Override
    public DownloadFile readFile(Long id) {
        DocumentDTO document = readDocument(id);
        String filePath = document.getPath();

        if (filePath == null || filePath.isEmpty()) {
            throw new RuntimeException("Chemin du fichier introuvable pour le document ID: " + id);
        }

        if (filePath.contains("\\") || filePath.contains(":/")) {
            // Cas 1 : Ancien chemin absolu (Windows/Local) détecté en base de données
            // On extrait juste le nom du fichier (ex: document-123.pdf)
            String fileName = Paths.get(filePath).getFileName().toString();
            // On le cherche dans le dossier "documents" sous la racine Linux
            filePath = Paths.get(documentProperties.getFileStorageRootPath(), DOCUMENT_ROOT_DIRECTORY, fileName)
                    .toString();
        } else if (!filePath.startsWith("/")) {
            // Cas 2 : Nouveau chemin relatif (ex: documents/document-123.pdf)
            // On ajoute simplement la racine configurée (/home/webgram/smartmifin/docs)
            filePath = Paths.get(documentProperties.getFileStorageRootPath(), filePath).toString();
        }
        // Si filePath commence par "/", on considère que c'est déjà un chemin absolu
        // Linux valide

        log.info("Tentative de lecture du document physique au chemin : {}", filePath);

        /* Getting downloadFile */
        DownloadFile downloadFile = DownloadFileUtils.generateDownloadFile(filePath);

        log.info("readFile end ok - documentId: {}", id);
        return downloadFile;
    }

    @Override
    @Transactional
    public DocumentDTO setPrincipal(Long id) {
        DocumentEntity document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document non retrouvé", id));

        // Set this document as principal
        document.setPrincipal(true);
        documentRepository.save(document);

        // Reset all other documents in the same category+categoryId
        resetOtherPrincipal(document);

        log.info("setPrincipal end ok - documentId: {}", id);
        return documentMapper.asDto(document);
    }

    public DocumentDTO addFile(Long id, MultipartFile file) {

        /* Checking file extension */
        if (documentProperties.getAcceptFileExtensions()
                .contains(FilenameUtils.getExtension(file.getOriginalFilename()))) {

            try (var fileInputStream = file.getInputStream()) {

                DocumentEntity documentEntity = documentRepository.findById(id)
                        .orElseThrow(() -> new ResourceNotFoundException(
                                MessageFormat.format(FOLDER_NOT_FOUND_MESSAGE, id)));

                /* Storing file document */
                documentEntity.setPath(
                        dataStorageService.storeFile(DOCUMENT_ROOT_DIRECTORY, DOCUMENT + documentEntity.getId(),
                                FilenameUtils.getExtension(file.getOriginalFilename()), fileInputStream));

                DocumentDTO documentUpdated = documentMapper.asDto(documentRepository.save(documentEntity));

                log.info("addFile end ok - documentId: {}", documentEntity.getId());
                log.trace("addFile end ok - document: {}", documentUpdated);

                return documentUpdated;

            } catch (IOException e) {
                log.error(MessageFormat.format("An error occurred with file: {0}", file.getOriginalFilename()), e);
                throw new ResourceNotFoundException(MessageFormat.format(FOLDER_NOT_FOUND_MESSAGE, id));
            }

        } else {
            throw new InvalidParameterException(MessageFormat.format(INVALID_EXTENSION_MESSAGE,
                    file.getOriginalFilename(), documentProperties.getAcceptFileExtensions()));
        }
    }

    /**
     * Reset principal flag for all other documents with the same category and
     * categoryId
     */
    private void resetOtherPrincipal(DocumentEntity currentDocument) {
        if (currentDocument.getCategory() != null && currentDocument.getCategoryId() != null) {
            List<DocumentEntity> otherPrincipals = documentRepository
                    .findByCategoryAndCategoryIdAndPrincipalTrue(
                            currentDocument.getCategory(), currentDocument.getCategoryId());
            for (DocumentEntity other : otherPrincipals) {
                if (!other.getId().equals(currentDocument.getId())) {
                    other.setPrincipal(false);
                    documentRepository.save(other);
                }
            }
        }
    }

    private void buildSearch(Map<String, String> searchParams, BooleanBuilder booleanBuilder) {
        if (Objects.nonNull(searchParams)) {
            var qEntity = QDocumentEntity.documentEntity;
            if (searchParams.containsKey("libelle"))
                booleanBuilder.and(qEntity.libelle.containsIgnoreCase(searchParams.get("libelle")));
            if (searchParams.containsKey("category"))
                booleanBuilder.and(qEntity.category.eq(CategoryDocument.valueOf(searchParams.get("category"))));
            if (searchParams.containsKey("categoryId"))
                booleanBuilder.and(qEntity.categoryId.eq(Long.valueOf(searchParams.get("categoryId"))));
            if (searchParams.containsKey("documentType"))
                booleanBuilder.and(qEntity.documentType.libelle.containsIgnoreCase(searchParams.get("documentType")));
            if (searchParams.containsKey("documentTypeId"))
                booleanBuilder.and(qEntity.documentType.id.eq(Long.valueOf(searchParams.get("documentTypeId"))));

        }
    }

}
