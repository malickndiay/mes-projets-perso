package sn.webg.smartmifin.models;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import org.apache.commons.lang3.StringUtils;
import sn.webg.smartmifin.entities.enums.Module;

import java.text.MessageFormat;
import java.util.Arrays;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

public enum SecurityPermissions {

    // --- DASHBOARD ---
    READ_TDB("Consulter Tableau de bord", Feature.DASHBOARD),

    // --- AGENT ---
    ADD_AGENT("Ajouter un agent", Feature.AGENTS),
    EDIT_AGENT("Modifier un agent", Feature.AGENTS),
    DELETE_AGENT("Supprimer un agent", Feature.AGENTS),
    READ_AGENT("Consulter un agent", Feature.AGENTS),
    DELETE_PHOTO_PROFIL("Supprimer une photo de profil d'un agent", Feature.AGENTS),
    READ_IMAGE("Consulter une image", Feature.AGENTS),
    ADD_PHOTO_PROFIL("Ajouter une photo de profil à un agent", Feature.AGENTS),
    READ_PHOTO_PROFIL("Consulter une photo de profil d'un agent", Feature.AGENTS),

    // --- PROFILS & UTILISATEURS ---
    ADD_PROFILE("Ajouter profil", Feature.PROFILS_PERMISSIONS),
    EDIT_PROFILE("Modifier profil", Feature.PROFILS_PERMISSIONS),
    DELETE_PROFILE("Supprimer profil", Feature.PROFILS_PERMISSIONS),
    READ_PROFILE("Consulter profil", Feature.PROFILS_PERMISSIONS),
    CONFIGURE_PROFILE("Configurer profil", Feature.PROFILS_PERMISSIONS),

    ADD_USER("Ajouter utilisateur", Feature.UTILISATEURS),
    EDIT_USER("Modifier utilisateur", Feature.UTILISATEURS),
    DELETE_USER("Supprimer utilisateur", Feature.UTILISATEURS),
    READ_USER("Consulter utilisateur", Feature.UTILISATEURS),

    // --- REFERENTIELS ---
    ADD_LABEL("Ajouter referentiel simple", Feature.REFERENTIELS),
    EDIT_LABEL("Modifier referentiel simple", Feature.REFERENTIELS),
    DELETE_LABEL("Supprimer referentiel simple", Feature.REFERENTIELS),
    READ_LABEL("Consulter referentiel simple", Feature.REFERENTIELS),

    // --- JOURNAL / LOGS ---
    READ_LOG("Consulter journal", Feature.JOURNAL_LOGS),

    // --- ALERTES ---
    READ_ALERTE("Consulter liste alerte", Feature.ALERTES),
    ADD_TEMPLATE("Ajouter modele d'alerte", Feature.ALERTES),
    EDIT_TEMPLATE("Modifier modele d'alerte", Feature.ALERTES),
    DELETE_TEMPLATE("Supprimer modele d'alerte", Feature.ALERTES),
    READ_TEMPLATE("Consulter modele d'alerte", Feature.ALERTES),

    // --- SYSTEM ---
    ALL_ACCESS("Toutes les permissions", Feature.ALL_ACCESS),

    // --- ORGANIGRAMME & STRUCTURES ---
    ADD_ORGANIGRAMME("Ajouter organigramme / structure", Feature.ORGANIGRAMME),
    EDIT_ORGANIGRAMME("Modifier organigramme / structure", Feature.ORGANIGRAMME),
    DELETE_ORGANIGRAMME("Supprimer organigramme / structure", Feature.ORGANIGRAMME),
    READ_ORGANIGRAMME("Consulter organigramme / structure", Feature.ORGANIGRAMME),
    CONFIG_FONCTION("Configurer fonction pour organigramme / structure", Feature.ORGANIGRAMME),

    // --- STRUCTURES ---
    ADD_STRUCTURE("Ajouter structure", Feature.STRUCTURES),
    EDIT_STRUCTURE("Modifier structure", Feature.STRUCTURES),
    DELETE_STRUCTURE("Supprimer structure", Feature.STRUCTURES),
    READ_STRUCTURE("Consulter structure", Feature.STRUCTURES),

    // --- DOCUMENTS ---
    READ_DOCUMENT("Consulter document ", Feature.DOCUMENTS),
    ADD_DOCUMENT("Ajouter document", Feature.DOCUMENTS),
    EDIT_DOCUMENT("Modifier document", Feature.DOCUMENTS),
    DELETE_DOCUMENT("Supprimer document", Feature.DOCUMENTS),
    READ_FILE_DOCUMENT("Lire document", Feature.DOCUMENTS),

    // --- Message ---
    ADD_MESSAGE("Envoyer un Message", Feature.MESSAGE),
    EDIT_MESSAGE("Modifier un Message", Feature.MESSAGE),
    DELETE_MESSAGE("Supprimer un Message", Feature.MESSAGE),
    READ_MESSAGE("Consulter les Messages", Feature.MESSAGE),

    // --- Chat ---
    ADD_CHAT_SESSION("Créer une session de chat", Feature.CHAT),
    EDIT_CHAT_SESSION("Modifier une session de chat", Feature.CHAT),
    DELETE_CHAT_SESSION("Supprimer une session de chat", Feature.CHAT),
    READ_CHAT_SESSION("Consulter les sessions de chat", Feature.CHAT),
    SEND_CHAT_MESSAGE("Envoyer un message dans le chat", Feature.CHAT),
    READ_PRESENCE("Consulter les utilisateurs en ligne", Feature.CHAT);

    @Getter
    private final String description;

    @Getter
    private final Feature feature;

    SecurityPermissions(String description, Feature feature) {
        this.description = description;
        this.feature = feature;
    }

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static SecurityPermissions fromValue(Object permission) {
        if (permission instanceof Map) {
            Map<String, Object> mapPermission = (Map<String, Object>) permission;
            if (mapPermission.containsKey("name")) {
                return SecurityPermissions.valueOf(mapPermission.get("name").toString());
            }
        }
        if (permission instanceof String) {
            return SecurityPermissions.valueOf(permission.toString());
        }
        throw new IllegalArgumentException(MessageFormat.format("{0} not found with the value: {1} in [{2}]", SecurityPermissions.class, permission, values()));
    }

    @JsonValue
    Map<String, Object> getSecurityPermissions() {
        return Map.of(
                "name", name(),
                "feature", feature,
                "description", description
        );
    }

    public static Set<SecurityPermissions> readSecurityPermissionsByModule(Module module) {
        if (Objects.isNull(module)) {
            return Arrays.stream(values())
                    .filter(securityPermissions -> !securityPermissions.equals(SecurityPermissions.ALL_ACCESS))
                    .collect(Collectors.toSet());
        }
        return Arrays.stream(values())
                .filter(securityPermissions -> !securityPermissions.equals(SecurityPermissions.ALL_ACCESS))
                .filter(securityPermissions -> securityPermissions.feature.getModule().equals(module))
                .collect(Collectors.toSet());
    }

    public static Set<SecurityPermissions> readSecurityPermissionsByModule(String module, String feature) {
        if (StringUtils.isNotEmpty(feature)) {
            return Arrays.stream(values())
                    .filter(securityPermissions -> !securityPermissions.equals(SecurityPermissions.ALL_ACCESS))
                    .filter(securityPermissions -> securityPermissions.feature.name().equals(feature))
                    .collect(Collectors.toSet());
        }
        if (StringUtils.isNotEmpty(module)) {
            return Arrays.stream(values())
                    .filter(securityPermissions -> !securityPermissions.equals(SecurityPermissions.ALL_ACCESS))
                    .filter(securityPermissions -> securityPermissions.feature.getModule().name().equals(module))
                    .collect(Collectors.toSet());
        }
        return Arrays.stream(values())
                .filter(securityPermissions -> !securityPermissions.equals(SecurityPermissions.ALL_ACCESS))
                .collect(Collectors.toSet());
    }

    public static Set<SecurityPermissions> getAllByModule(String name) {
        return Arrays
                .stream(values())
                .filter(securityPermissions -> securityPermissions.feature.getModule().name().equals(name))
                .collect(Collectors.toSet());
    }

    public static Set<SecurityPermissions> filterByModuleAndFeature(String module, String feature) {
        if (Objects.nonNull(feature)) {
            return Arrays.stream(values())
                    .filter(securityPermissions -> (securityPermissions.feature.getModule().name().equals(module) && securityPermissions.getFeature().name().equals(feature)))
                    .collect(Collectors.toSet());
        } else {
            return Arrays.stream(values())
                    .filter(securityPermissions -> (securityPermissions.feature.getModule().name().equals(module)))
                    .collect(Collectors.toSet());
        }
    }
}
