package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AlertRule {
    static final String ALERTE_API_PREFIX = "/alertes";
    static final String ALERT_ID = "/{alertId}";

    @Bean
    public SecurityRule setAlertTotRead() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(ALERTE_API_PREFIX + ALERT_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_ALERTE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAll() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(ALERTE_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_ALERTE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }


}
