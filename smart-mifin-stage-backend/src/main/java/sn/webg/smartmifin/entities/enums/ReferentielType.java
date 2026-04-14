package sn.webg.smartmifin.entities.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;

import java.text.MessageFormat;
import java.util.Map;

public enum ReferentielType {
    TYPE_DOCUMENT("Type de documemt", "Paramétrage des types de document"),
    TYPE_STRUCTURE("Type de structure", "Paramétrage des types de structure"),
    COUNTRY("Pays", "Paramétrage pays"),
    REGION("Région", "Paramétrage des régions"),
    FONCTION("Fonction", "Paramétrage des fonctions"),
    LANGUE("Langue", "Paramétrage des langues"),

    ;

    @Getter
    private final String label;
    @Getter
    private final String description;

    ReferentielType(String label, String description) {
        this.label = label;
        this.description = description;
    }

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static ReferentielType fromValue(Object referentielType) {
        if (referentielType instanceof Map) {
            Map<String, Object> mapReferentielType = (Map<String, Object>) referentielType;
            if (mapReferentielType.containsKey("name")) {
                return ReferentielType.valueOf(mapReferentielType.get("name").toString());
            }
        }
        if (referentielType instanceof String) {
            return ReferentielType.valueOf(referentielType.toString());
        }
        throw new IllegalArgumentException(MessageFormat.format("{0} not found with the value: {1} in [{2}]",
                ReferentielType.class, referentielType, values()));
    }

    @JsonValue
    Map<String, Object> getModule() {
        return Map.of(
                "name", name(),
                "label", label,
                "description", description);
    }
}
