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

public enum TypeOperation {
    CHANGEMENT_NOM("Changement de nom de l'unité"),
    SUPPRESSION_UNITE("Suppression de l'unité et ses enfants");

    @Getter
    @Setter
    private String description;

    TypeOperation(String description) {
        this.description = description;
    }

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static TypeOperation fromValue(Object typeOperation) {
        if (typeOperation instanceof Map) {
            Map<String, Object> mapTypeOperation = (Map<String, Object>) typeOperation;
            if (mapTypeOperation.containsKey("name")) {
                return TypeOperation.valueOf(mapTypeOperation.get("name").toString());
            }
        }
        if (typeOperation instanceof String) {
            return TypeOperation.valueOf(typeOperation.toString());
        }
        throw new IllegalArgumentException(MessageFormat.format("{0} not found with the value: {1} in [{2}]",
                TypeOperation.class, typeOperation, values()));
    }

    @JsonValue
    Map<String, Object> getModule() {
        return Map.of(
                "name", name(),
                "description", description
        );
    }

    public static Set<TypeOperation> getAllTypeOperations() {
        return stream(values())
                .collect(Collectors.toSet());
    }
}
