package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class DashboardRule {

    static final String DASHBOARD_API_PREFIX = "/dashboard";
    static final String DASHBOARD_STATS = "/stats";

    @Bean
    public SecurityRule readDashboardStats() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(DASHBOARD_API_PREFIX + DASHBOARD_STATS)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_TDB)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }
}
