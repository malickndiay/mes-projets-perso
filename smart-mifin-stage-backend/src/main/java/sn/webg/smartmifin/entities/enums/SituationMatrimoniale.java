package sn.webg.smartmifin.entities.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.Setter;

import java.text.MessageFormat;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Arrays.stream;

public enum SituationMatrimoniale {

    CELIBATAIRE("Célibataire"),
    MARIE("Marié(e)"),
    DIVORCE("Divorcé(e)"),
    VEUF("Veuf / Veuve");

    @Getter
    @Setter
    private String description;

    SituationMatrimoniale(String description) {
        this.description = description;
    }

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static SituationMatrimoniale fromValue(Object value) {
        if (value instanceof Map) {
            Map<String, Object> map = (Map<String, Object>) value;
            if (map.containsKey("name")) {
                return SituationMatrimoniale.valueOf(map.get("name").toString());
            }
        }
        if (value instanceof String) {
            return SituationMatrimoniale.valueOf(value.toString());
        }
        throw new IllegalArgumentException(
                MessageFormat.format("{0} not found with value: {1}", SituationMatrimoniale.class, value)
        );
    }

    @JsonValue
    public Map<String, Object> toJson() {
        return Map.of(
                "name", name(),
                "description", description
        );
    }

    public static Set<SituationMatrimoniale> getAll() {
        return stream(values()).collect(Collectors.toSet());
    }
}

