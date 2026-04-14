package sn.webg.smartmifin.entities.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.Setter;

import java.text.MessageFormat;
import java.util.Arrays;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

public enum Zone {
    SENEGAL("Sénégal"),
    HORS_SENEGAL("Hors Sénégal");


    @Getter
    @Setter
    String description;

    Zone(String description) {
        this.description = description;
    }

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static Zone fromValue(Object zone) {
        if (zone instanceof Map) {
            Map<String, Object> mapZone = (Map<String, Object>) zone;
            if (mapZone.containsKey("name")) {
                return Zone.valueOf(mapZone.get("name").toString());
            }
        }
        if (zone instanceof String) {
            return Zone.valueOf(zone.toString());
        }
        throw new IllegalArgumentException(MessageFormat.format("{0} not found with the value: {1} in [{2}]", Zone.class, zone, values()));
    }

    @JsonValue
    Map<String, Object> getModule() {
        return Map.of(
                "name", name(),
                "description", description
        );
    }

    public static Set<Zone> getAllZone() {
        return Arrays.stream(values())
                .collect(Collectors.toSet());
    }
}
