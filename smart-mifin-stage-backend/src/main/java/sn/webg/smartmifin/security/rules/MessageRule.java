package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class MessageRule {

    static final String MESSAGE_API_PREFIX = "/messages";
    static final String ID_VAR             = "/{id}";
    static final String ALL                = "/all";
    static final String COUNT              = "/count";
    static final String STATUT             = "/{id}/statut";
    static final String REPONDRE           = "/{id}/repondre";

    // GET /messages/all
    @Bean
    public SecurityRule readAllMessages() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(MESSAGE_API_PREFIX + ALL)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_MESSAGE)
                .end();
    }

    // GET /messages/{id}
    @Bean
    public SecurityRule readMessage() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(MESSAGE_API_PREFIX + ID_VAR)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_MESSAGE)
                .end();
    }

    // GET /messages/count
    @Bean
    public SecurityRule countMessages() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(MESSAGE_API_PREFIX + COUNT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_MESSAGE)
                .end();
    }

    // POST /messages
    @Bean
    public SecurityRule createMessage() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(MESSAGE_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.ADD_MESSAGE)
                .end();
    }

    // POST /messages/{id}/repondre
    @Bean
    public SecurityRule repondreMessage() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(MESSAGE_API_PREFIX + REPONDRE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.EDIT_MESSAGE)
                .end();
    }

    // PATCH /messages/{id}/statut
    @Bean
    public SecurityRule updateStatutMessage() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PATCH)
                .apiPattern(MESSAGE_API_PREFIX + STATUT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.EDIT_MESSAGE)
                .end();
    }

    // DELETE /messages/{id}
    @Bean
    public SecurityRule deleteMessage() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.DELETE)
                .apiPattern(MESSAGE_API_PREFIX + ID_VAR)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.DELETE_MESSAGE)
                .end();
    }
}
