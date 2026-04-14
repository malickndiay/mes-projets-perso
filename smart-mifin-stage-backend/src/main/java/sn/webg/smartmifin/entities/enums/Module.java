package sn.webg.smartmifin.entities.enums;

import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.Setter;

import java.util.Arrays;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

public enum Module {

    PRINCIPAL("Principal"),
    RELATIONS_USAGERS("Relations Usagers"),
    ADMINISTRATION("Administration"),
    PARAMETRES_SYSTEME("Paramètres & Système");

    @Getter
    @Setter
    String description;

    Module(String description) {
        this.description = description;
    }

    @JsonValue
    Map<String, Object> getModule() {
        return Map.of(
                "name", name(),
                "description", description);
    }

    public static Set<Module> readModules() {
        return Arrays.stream(values())
                .collect(Collectors.toSet());
    }
}
