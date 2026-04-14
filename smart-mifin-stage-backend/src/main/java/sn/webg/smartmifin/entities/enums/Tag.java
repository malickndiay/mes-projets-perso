package sn.webg.smartmifin.entities.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

import java.text.MessageFormat;
import java.util.Map;

public enum Tag {
    AGENT,
    DUREE,
    USER,
    DUREE_RESTANT,
    DATE_DEBUT,
    DATE_FIN,
    LIBELLE;

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static Tag fromValue(Object tag) {
        if (tag instanceof Map) {
            Map<String, Object> mapTag = (Map<String, Object>) tag;
            if (mapTag.containsKey("name")) {
                return Tag.valueOf(mapTag.get("name").toString());
            }
        }
        if (tag instanceof String) {
            return Tag.valueOf(tag.toString());
        }
        throw new IllegalArgumentException(MessageFormat.format("{0} not found with the value: {1} in [{2}]", Tag.class, tag, values()));
    }

    @JsonValue
    Map<String, Object> getModule() {
        return Map.of(
                "name", name()
        );
    }
}
