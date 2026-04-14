package sn.webg.smartmifin.models;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import sn.webg.smartmifin.entities.enums.Module;

import java.text.MessageFormat;
import java.util.Arrays;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

public enum Feature {

    // --- MODULE: PRINCIPAL ---
    DASHBOARD("Tableau de bord", Module.PRINCIPAL),

    // --- MODULE: RELATIONS USAGERS ---
    MESSAGE("Messages", Module.RELATIONS_USAGERS),
    CHAT("Chat en temps réel", Module.RELATIONS_USAGERS),

    // --- MODULE: ADMINISTRATION ---
    DOCUMENTS("Documents", Module.ADMINISTRATION),
    UTILISATEURS("Utilisateurs", Module.ADMINISTRATION),
    AGENTS("Agents", Module.ADMINISTRATION),
    ORGANIGRAMME("Organigramme", Module.ADMINISTRATION),
    STRUCTURES("Structures", Module.ADMINISTRATION),
    PROFILS_PERMISSIONS("Profils & Permissions", Module.ADMINISTRATION),

    // --- MODULE: PARAMÈTRES & SYSTÈME ---
    REFERENTIELS("Referentiels", Module.PARAMETRES_SYSTEME),
    ALERTES("Alertes", Module.PARAMETRES_SYSTEME),
    JOURNAL_LOGS("Journal (Logs)", Module.PARAMETRES_SYSTEME),

    // --- SYSTEM / SUPER ADMIN ---
    ALL_ACCESS("Toutes les permissions", Module.ADMINISTRATION);

    @Getter
    private final String description;

    @Getter
    private final Module module;

    Feature(String description, Module module) {
        this.description = description;
        this.module = module;
    }

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static Feature fromValue(Object feature) {
        if (feature instanceof Map) {
            Map<String, Object> mapFeature = (Map<String, Object>) feature;
            if (mapFeature.containsKey("name")) {
                return Feature.valueOf(mapFeature.get("name").toString());
            }
        }
        if (feature instanceof String) {
            return Feature.valueOf(feature.toString());
        }
        throw new IllegalArgumentException(MessageFormat.format("{0} not found with the value: {1} in [{2}]", Feature.class, feature, values()));
    }

    @JsonValue
    Map<String, Object> getFeature() {
        return Map.of(
                "name", name(),
                "module", module,
                "description", description
        );
    }

    public static Set<Feature> readFeatureByModule(String moduleName) {
        if (Objects.isNull(moduleName)) {
            return Arrays.stream(values())
                    .filter(feature -> !feature.equals(Feature.ALL_ACCESS))
                    .collect(Collectors.toSet());
        }
        return Arrays.stream(values())
                .filter(feature -> !feature.equals(Feature.ALL_ACCESS))
                .filter(feature -> feature.module.name().equals(moduleName))
                .collect(Collectors.toSet());
    }

    public static Set<Feature> getAllByModule(String moduleName) {
        return Arrays.stream(values())
                .filter(feature -> feature.module.name().equals(moduleName))
                .collect(Collectors.toSet());
    }
}
