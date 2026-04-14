package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class DocumentRule {

    // Définition des constantes pour éviter les erreurs de frappe
    static final String DOCUMENT_API_PREFIX = "/documents";
    static final String DOCUMENT_ID = "/{documentId}";
    static final String DOWNLOAD_PREFIX = "/{id}/_download";
    static final String VIEW_PREFIX = "/{id}/_view";

    // 1. Règle pour visualiser le document (Inline view)
    @Bean
    public SecurityRule readDocumentView() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(DOCUMENT_API_PREFIX + VIEW_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_DOCUMENT)
                .hasPermission(SecurityPermissions.READ_FILE_DOCUMENT)
                .hasPermission(SecurityPermissions.READ_LABEL)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    // 2. Règle pour télécharger le document
    @Bean
    public SecurityRule readFileDocument() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(DOCUMENT_API_PREFIX + DOWNLOAD_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_DOCUMENT)
                .hasPermission(SecurityPermissions.READ_FILE_DOCUMENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    // 3. Création de document
    @Bean
    public SecurityRule createDocument() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(DOCUMENT_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ADD_DOCUMENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    // 4. Lecture des métadonnées d'un document spécifique
    @Bean
    public SecurityRule readDocument() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(DOCUMENT_API_PREFIX + "/{id}")
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_DOCUMENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    // 5. Lecture de la liste (Pagination)
    @Bean
    public SecurityRule readAllDocument() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(DOCUMENT_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_DOCUMENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    // 6. Modification
    @Bean
    public SecurityRule updateDocument() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PUT)
                .apiPattern(DOCUMENT_API_PREFIX + "/{documentId}")
                .build()
                .condition()
                .hasPermission(SecurityPermissions.EDIT_DOCUMENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    // 7. Suppression
    @Bean
    public SecurityRule deleteDocument() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.DELETE)
                .apiPattern(DOCUMENT_API_PREFIX + "/{id}")
                .build()
                .condition()
                .hasPermission(SecurityPermissions.DELETE_DOCUMENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }
}
