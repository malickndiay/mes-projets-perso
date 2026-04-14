package sn.webg.smartmifin.entities.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.Setter;

import java.text.MessageFormat;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

public enum TypeAlerte {

    // ─── MESSAGERIE ───────────────────────────────────────────────────────
    NOUVEAU_MESSAGE_CONTACT("Nouveau message de contact", CategorieAlerte.MESSAGERIE,
            List.of(Tag.LIBELLE, Tag.DATE_DEBUT));

    @Getter
    @Setter
    String description;
    @Getter
    @Setter
    CategorieAlerte categorieAlerte;
    @Getter
    @Setter
    List<Tag> tags;

    TypeAlerte(String description, CategorieAlerte categorieAlerte, List<Tag> tags) {
        this.description = description;
        this.tags = tags;
        this.categorieAlerte = categorieAlerte;
    }

    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static TypeAlerte fromValue(Object typeAlerte) {
        if (typeAlerte instanceof Map) {
            Map<String, Object> mapTypeAlerte = (Map<String, Object>) typeAlerte;
            if (mapTypeAlerte.containsKey("name")) {
                return TypeAlerte.valueOf(mapTypeAlerte.get("name").toString());
            }
        }
        if (typeAlerte instanceof String) {
            return TypeAlerte.valueOf(typeAlerte.toString());
        }
        throw new IllegalArgumentException(MessageFormat.format("{0} not found with the value: {1} in [{2}]",
                TypeAlerte.class, typeAlerte, values()));
    }

    @JsonValue
    Map<String, Object> getModule() {
        return Map.of(
                "name", name(),
                "description", description,
                "categorieAlerte", categorieAlerte,
                "tags", tags);
    }

    public static Set<TypeAlerte> getAllTypesAlerte() {
        return Arrays.stream(values()).collect(Collectors.toSet());
    }

    public static Set<TypeAlerte> getAllTypesAlerte(CategorieAlerte categorieAlerte) {
        return Arrays.stream(values())
                .filter(typeAlertes -> typeAlertes.categorieAlerte.equals(categorieAlerte))
                .collect(Collectors.toSet());
    }
}
