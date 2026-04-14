package sn.webg.smartmifin.services;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;
import sn.webg.smartmifin.models.DocumentDTO;
import sn.webg.smartmifin.models.DownloadFile;

import java.io.IOException;
import java.util.Map;

public interface DocumentService {
    DocumentDTO createDocument(MultipartFile file, String document) throws IOException;

    DocumentDTO updateDocument(MultipartFile file, DocumentDTO document);

    DocumentDTO readDocument(Long id);

    void deleteDocument(Long conditionnalityId);

    Page<DocumentDTO> readAllDocument(Map<String, String> searchParams, Pageable pageable);

    java.util.List<DocumentDTO> readAllByCategoryAndId(String category, Long categoryId);

    DownloadFile readFile(Long id);

    DocumentDTO setPrincipal(Long id);
}
