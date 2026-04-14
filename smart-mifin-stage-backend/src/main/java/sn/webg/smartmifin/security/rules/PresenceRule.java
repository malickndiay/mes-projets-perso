package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PresenceRule {

    static final String PRESENCE_API_PREFIX = "/presence";
    static final String ONLINE              = "/online";
    static final String COUNT               = "/count";

    static final String ALL = "/all";

    // GET /presence/all  — tous les utilisateurs avec leur statut online/offline
    @Bean
    public SecurityRule readAllUsersWithPresence() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(PRESENCE_API_PREFIX + ALL)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_PRESENCE)
                .end();
    }

    // GET /presence/online
    @Bean
    public SecurityRule readOnlineUsers() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(PRESENCE_API_PREFIX + ONLINE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_PRESENCE)
                .end();
    }

    // GET /presence/count
    @Bean
    public SecurityRule countOnlineUsers() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(PRESENCE_API_PREFIX + COUNT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_PRESENCE)
                .end();
    }
}
