package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class TemplateRule {
    static final String TEMPLATE_PREFIX = "/templates";
    //static final String TAG_ID = "/{tagId}";

    static final String TEMPLATE_ID = "/{templateId}";

    static final String TEMPLATE_ALERTE = "/readAllTypeAlerte";
    static final String TEMPLATE_ALERTE_NOT = "/alertTypeNotAdded";

    static final String TEMPLATE_PRIORITY = "/readAllPriorities";
    static final String TEMPLATE_CATEGORY_ALERTE = "/readAllCategorieAlerte";

    @Bean
    public SecurityRule createTemplate() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(TEMPLATE_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ADD_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule updateTemplate() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PUT)
                .apiPattern(TEMPLATE_PREFIX + TEMPLATE_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.EDIT_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readTemplates() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(TEMPLATE_PREFIX + TEMPLATE_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_TEMPLATE)
                .hasPermission(SecurityPermissions.ADD_TEMPLATE)
                .hasPermission(SecurityPermissions.EDIT_TEMPLATE)
                .hasPermission(SecurityPermissions.DELETE_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAllTemplates() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(TEMPLATE_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_TEMPLATE)
                .hasPermission(SecurityPermissions.ADD_TEMPLATE)
                .hasPermission(SecurityPermissions.EDIT_TEMPLATE)
                .hasPermission(SecurityPermissions.DELETE_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }
    @Bean
    public SecurityRule readAllTypeAlerte() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(TEMPLATE_PREFIX + TEMPLATE_ALERTE )
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_TEMPLATE)
                .hasPermission(SecurityPermissions.ADD_TEMPLATE)
                .hasPermission(SecurityPermissions.EDIT_TEMPLATE)
                .hasPermission(SecurityPermissions.DELETE_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAllTypeAlerteNot() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(TEMPLATE_PREFIX + TEMPLATE_ALERTE_NOT )
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_TEMPLATE)
                .hasPermission(SecurityPermissions.ADD_TEMPLATE)
                .hasPermission(SecurityPermissions.EDIT_TEMPLATE)
                .hasPermission(SecurityPermissions.DELETE_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }
    @Bean
    public SecurityRule deleteTemplate() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.DELETE)
                .apiPattern(TEMPLATE_PREFIX + TEMPLATE_ID )
                .build()
                .condition()
                .hasPermission(SecurityPermissions.DELETE_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAllPriorities() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(TEMPLATE_PREFIX + TEMPLATE_PRIORITY)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_TEMPLATE)
                .hasPermission(SecurityPermissions.ADD_TEMPLATE)
                .hasPermission(SecurityPermissions.EDIT_TEMPLATE)
                .hasPermission(SecurityPermissions.DELETE_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAllCategoryAlert() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(TEMPLATE_PREFIX + TEMPLATE_CATEGORY_ALERTE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_TEMPLATE)
                .hasPermission(SecurityPermissions.ADD_TEMPLATE)
                .hasPermission(SecurityPermissions.EDIT_TEMPLATE)
                .hasPermission(SecurityPermissions.DELETE_TEMPLATE)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }
}
