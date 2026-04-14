package sn.webg.smartmifin.services.impl;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.io.FilenameUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sn.webg.smartmifin.properties.DocumentProperties;
import sn.webg.smartmifin.services.DataStorageService;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;


@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
@FieldDefaults(level = AccessLevel.PRIVATE)
public class DataStorageServiceImpl implements DataStorageService {

    final DocumentProperties documentProperties;

    @Override
    public String storeFile(String type, String reference, String extension, InputStream inputStream) {
        // Chemin relatif (ex: demarche-images/demarche-4116.png)
        String relativePath = type + "/" + reference + FilenameUtils.EXTENSION_SEPARATOR + extension;

        // Construction du chemin absolu pour l'écriture physique sur le disque
        final var absoluteFilePath = Paths.get(documentProperties.getFileStorageRootPath(), type,
                reference + FilenameUtils.EXTENSION_SEPARATOR + extension);

        absoluteFilePath.getParent().toFile().mkdirs();

        try {
            Files.copy(inputStream, absoluteFilePath, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            log.error("Erreur lors du stockage: {} {}", absoluteFilePath, e);
            throw new RuntimeException("Erreur stockage fichier", e);
        }

        return relativePath; // <--- ON RETOURNE LE CHEMIN RELATIF POUR LA DB
    }
}
