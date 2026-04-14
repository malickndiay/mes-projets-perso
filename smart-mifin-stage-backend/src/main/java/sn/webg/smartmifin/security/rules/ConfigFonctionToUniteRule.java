package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class ConfigFonctionToUniteRule {
    static final String CONFIG_FONCTION_API_PREFIX = "/configFonctionToUnites";
    static final String CONFIG_FONCTION_ID = "/{configFonctionToUniteId}";

    @Bean
    public SecurityRule createConfigFonction() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(CONFIG_FONCTION_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.CONFIG_FONCTION)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readConfigFonction() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(CONFIG_FONCTION_API_PREFIX + CONFIG_FONCTION_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.CONFIG_FONCTION)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readConfigFonctions() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(CONFIG_FONCTION_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.CONFIG_FONCTION)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                // TODO: a completer avec les permissions de l'utilisateur
                .end();
    }

    @Bean
    public SecurityRule updateConfigFonction() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PUT)
                .apiPattern(CONFIG_FONCTION_API_PREFIX + CONFIG_FONCTION_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.CONFIG_FONCTION)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule deleteConfigFonction() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.DELETE)
                .apiPattern(CONFIG_FONCTION_API_PREFIX + CONFIG_FONCTION_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.CONFIG_FONCTION)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

}
