package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class ChatRule {

    static final String CHAT_PREFIX       = "/chat";
    static final String SESSIONS          = "/sessions";
    static final String SESSION_ID        = "/sessions/{id}";
    static final String SESSIONS_ALL      = "/sessions/all";
    static final String SESSIONS_COUNT    = "/sessions/count";
    static final String SESSION_STATUT    = "/sessions/{id}/statut";
    static final String SESSION_MESSAGES  = "/sessions/{sessionId}/messages";
    static final String SESSION_MSG_LU    = "/sessions/{sessionId}/messages/lu";

    // GET /chat/sessions/all
    @Bean
    public SecurityRule readAllChatSessions() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(CHAT_PREFIX + SESSIONS_ALL)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_CHAT_SESSION)
                .end();
    }

    // GET /chat/sessions/{id}
    @Bean
    public SecurityRule readChatSession() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(CHAT_PREFIX + SESSION_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_CHAT_SESSION)
                .end();
    }

    // GET /chat/sessions/count
    @Bean
    public SecurityRule countChatSessions() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(CHAT_PREFIX + SESSIONS_COUNT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_CHAT_SESSION)
                .end();
    }

    // GET /chat/sessions/{sessionId}/messages
    @Bean
    public SecurityRule readChatMessages() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(CHAT_PREFIX + SESSION_MESSAGES)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_CHAT_SESSION)
                .end();
    }

    // POST /chat/sessions
    @Bean
    public SecurityRule createChatSession() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(CHAT_PREFIX + SESSIONS)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.ADD_CHAT_SESSION)
                .end();
    }

    // POST /chat/sessions/{sessionId}/messages
    @Bean
    public SecurityRule sendChatMessage() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(CHAT_PREFIX + SESSION_MESSAGES)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.SEND_CHAT_MESSAGE)
                .end();
    }

    // PATCH /chat/sessions/{id}/statut
    @Bean
    public SecurityRule updateChatSessionStatut() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PATCH)
                .apiPattern(CHAT_PREFIX + SESSION_STATUT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.EDIT_CHAT_SESSION)
                .end();
    }

    // PATCH /chat/sessions/{sessionId}/messages/lu
    @Bean
    public SecurityRule markChatMessagesLu() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PATCH)
                .apiPattern(CHAT_PREFIX + SESSION_MSG_LU)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.SEND_CHAT_MESSAGE)
                .end();
    }

    // DELETE /chat/sessions/{id}
    @Bean
    public SecurityRule deleteChatSession() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.DELETE)
                .apiPattern(CHAT_PREFIX + SESSION_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.DELETE_CHAT_SESSION)
                .end();
    }
}
