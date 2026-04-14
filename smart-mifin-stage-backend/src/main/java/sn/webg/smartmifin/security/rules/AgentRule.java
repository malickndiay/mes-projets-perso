package sn.webg.smartmifin.security.rules;

import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import sn.webg.smartmifin.models.SecurityPermissions;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AgentRule {
    static final String AGENT_API_PREFIX = "/agents";
    static final String AGENT_NON = "/non-douanier";
    static final String AGENT_ID = "/{agentId}";
    static final String AGENT_PHOTOPROFIL = "/photo-profil/{agentId}";
    static final String AGENT_MATRICULE = "/matricule/{matricule}";
    static final String DOWN_LOAD = "/{id}/_download";
    static final String READ_IMAGE = "/{id}/readimage";
    static final String IMPORT = "/import";
    static final String EXPORT = "/export";
    static final String EXPORT_AGENT_RETRAITE = "/export-agent-retraite";
    static final String AGENTBYUNITE = "/agent-by-unites";
    static final String NOT_USER = "/notInUser";
    static final String ADD_FILE = "/addFile";
    static final String ADD_PHOTO_PROFIL = "/{id}/photo";
    static final String AFFECTABLE = "/affectable/{affectationId}";
    static final String AFFECTABLE_NOT_IN = "/affectableNotIn/{affectationId}/{isAffectable}/{searchParam}";
    static final String MUST_ADVANCE_BY_ECHELON = "/mustAdvanceByEchelon";
    static final String MUST_ADVANCE_BY_GRADE = "/mustAdvanceByGrade";
    static final String MUST_ADVANCE_BY_TITULARISATION = "/mustAdvanceByTitularisation";
    static final String MUST_ADVANCE_BY_VSM = "/mustAdvanceByVsm";
    static final String EXPORT_AGENT_BY_UNITY = "/export/unite/";
    static final String AGENT_CONTACT = "/{agentId}/contact";
    static final String VIEW_BUTTON_AGENT = "/viewButton/{agentId}";

    @Bean
    public SecurityRule readAllAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.ADD_PROFILE)
                .hasPermission(SecurityPermissions.READ_AGENT)
                .end();
    }

    @Bean
    public SecurityRule saveAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(AGENT_API_PREFIX)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ADD_AGENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule updateAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PUT)
                .apiPattern(AGENT_API_PREFIX + AGENT_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.EDIT_AGENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + AGENT_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAgentByMatricule() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + AGENT_MATRICULE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_AGENT)
                .end();
    }

    @Bean
    public SecurityRule deleteAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.DELETE)
                .apiPattern(AGENT_API_PREFIX + AGENT_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.DELETE_AGENT)
                .hasPermission(SecurityPermissions.DELETE_AGENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule deletePhotoProfil() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.DELETE)
                .apiPattern(AGENT_API_PREFIX + AGENT_PHOTOPROFIL)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.DELETE_PHOTO_PROFIL)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule downloadAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + DOWN_LOAD)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_PHOTO_PROFIL)
                .hasPermission(SecurityPermissions.READ_DOCUMENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readImage() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + READ_IMAGE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.READ_PHOTO_PROFIL)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule importAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(AGENT_API_PREFIX + IMPORT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule exportAgent() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + EXPORT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule exportAgentsByUnite() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + EXPORT_AGENT_BY_UNITY + AGENT_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }
    @Bean
    public SecurityRule exportAgentRetraite() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + EXPORT_AGENT_RETRAITE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAgentNotInUser() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + NOT_USER)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule addFile() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(AGENT_API_PREFIX + AGENT_ID)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule readAffectable() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX+AFFECTABLE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule getAgentsByUnite() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX+AGENTBYUNITE)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .hasPermission(SecurityPermissions.READ_AGENT)
                .end();
    }

    @Bean
    public SecurityRule uploadProfilePhoto() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.POST)
                .apiPattern(AGENT_API_PREFIX+ADD_PHOTO_PROFIL)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ADD_PHOTO_PROFIL)
                .hasPermission(SecurityPermissions.READ_PHOTO_PROFIL)
                .hasPermission(SecurityPermissions.DELETE_PHOTO_PROFIL)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }
    @Bean
    public SecurityRule updateAgentContact() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.PATCH)
                .apiPattern(AGENT_API_PREFIX + AGENT_CONTACT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.EDIT_AGENT)
                .hasPermission(SecurityPermissions.EDIT_AGENT)
                .hasPermission(SecurityPermissions.ALL_ACCESS)
                .end();
    }

    @Bean
    public SecurityRule getButtonPermission() {
        return SecurityRule.builder()
                .httpMethod(HttpMethod.GET)
                .apiPattern(AGENT_API_PREFIX + VIEW_BUTTON_AGENT)
                .build()
                .condition()
                .hasPermission(SecurityPermissions.ALL_ACCESS)
//                .hasPermission(SecurityPermissions.READ_BUTTON_PROMOTION)
//                .hasPermission(SecurityPermissions.READ_BUTTON_MOUVEMENT)
//                .hasPermission(SecurityPermissions.READ_BUTTON_AVANCEMENT)
//                .hasPermission(SecurityPermissions.READ_BUTTON_EVALUATION)
//                .hasPermission(SecurityPermissions.READ_BUTTON_AFFECTATION)
//                .hasPermission(SecurityPermissions.READ_BUTTON_SANCTION)
//                .hasPermission(SecurityPermissions.READ_BUTTON_DIPLOME)
//                .hasPermission(SecurityPermissions.READ_BUTTON_COMPETENCE)
//                .hasPermission(SecurityPermissions.READ_BUTTON_CONGE)
//                .hasPermission(SecurityPermissions.READ_BUTTON_DOSSIER)
//                .hasPermission(SecurityPermissions.READ_BUTTON_FICHE_SYNTHESE)
//                .hasPermission(SecurityPermissions.READ_BUTTON_DISTINCTION)
//                .hasPermission(SecurityPermissions.READ_BUTTON_SORTIE)
//                .hasPermission(SecurityPermissions.READ_BUTTON_FAMILLE)
//                .hasPermission(SecurityPermissions.READ_BUTTON_ORDRE_MISSION)
                .end();
    }
}
