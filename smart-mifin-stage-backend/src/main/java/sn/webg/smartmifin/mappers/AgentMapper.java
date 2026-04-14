package sn.webg.smartmifin.mappers;

import org.apache.commons.lang3.StringUtils;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.ReportingPolicy;
import org.springframework.beans.factory.annotation.Autowired;
import sn.webg.smartmifin.entities.AgentEntity;
import sn.webg.smartmifin.entities.LabelEntity;
import sn.webg.smartmifin.entities.OrganigrammeEntity;
import sn.webg.smartmifin.entities.UniteEntity;
import sn.webg.smartmifin.entities.enums.SexType;
import sn.webg.smartmifin.exceptions.ResourceNotFoundException;
import sn.webg.smartmifin.models.AgentDTO;
import sn.webg.smartmifin.repositories.OrganigrammeRepository;
import sn.webg.smartmifin.repositories.UniteRepository;
import sn.webg.smartmifin.services.modelExcel.AgentExcelDTO;

import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = "spring")
public abstract class AgentMapper implements EntityMapper<AgentDTO, AgentEntity> {

    @Autowired
    private UniteRepository uniteRepository;

    @Autowired
    private OrganigrammeRepository organigrammeRepository;

    @Override
    @Mapping(target = "fonction", source = "fonctionId", qualifiedByName = "getFonction")
    @Mapping(target = "unite", source = "uniteId", qualifiedByName = "getUnite")
    @Mapping(target = "typeAgent", source = "typeAgentId", qualifiedByName = "getTypeAgent")
    public abstract AgentEntity asEntity(AgentDTO agentDTO);

    @Mapping(target = "age", source = "dateNaissance", qualifiedByName = "getAge")
    @Mapping(target = "anneeRetraite", source = "agent", qualifiedByName = "getAnneeRetraite")
    @Mapping(target = "unitepath",source = "unite",  qualifiedByName = "getUnitePath")
    public abstract AgentDTO asDto(AgentEntity agent);

    @Mapping(target = "unite", source = "codeUnite", qualifiedByName = "getUniteByCode")
    @Mapping(target = "sexe", source = "sexe", qualifiedByName = "getSexeByCode")
    @Mapping(target = "position", source = "position", qualifiedByName = "getPosition")
    public abstract AgentEntity asEntity(AgentExcelDTO dto);

    @Named("getTypeAgent")
    public LabelEntity getTypeAgent(Long typeAgentId) {
        if(Objects.nonNull(typeAgentId)) {
            return LabelEntity.builder().id(typeAgentId).build();
        }
        return null;
    }

    @Named("getPosition")
    public Boolean getPosition(String codePosition) {
        if(StringUtils.isNotEmpty(codePosition)){
            if("ACTIVITE".equalsIgnoreCase(codePosition)){
                return true;
            }
            return false;
        }
        return true;
    }

    @Named("getSexeByCode")
    public SexType getSexe(String codeSexe) {
        if(StringUtils.isNotEmpty(codeSexe)){
            if("MASCULIN".equalsIgnoreCase(codeSexe) || "M".equalsIgnoreCase(codeSexe)){
                return SexType.M;
            }else if("FEMININ".equalsIgnoreCase(codeSexe) || "F".equalsIgnoreCase(codeSexe)){
                return SexType.F;
            }
            return null;
        }
        return null;
    }

    @Named("getUniteByCode")
    public OrganigrammeEntity getUniteByCode(String codeUnite) {
//        if(StringUtils.isNotEmpty(codeUnite)){
//           var org = organigrammeRepository.findByCode(codeUnite);
//           if(org.isPresent()){
//               return org.get();
//           }
//           return null;
//        }
        return null;
    }

    @Named("getFonction")
    public LabelEntity getFonction(Long fonctionId) {

        if(Objects.nonNull(fonctionId)) {
            return LabelEntity.builder().id(fonctionId).build();
        }
        return null;
    }

    @Named("getUnite")
    public OrganigrammeEntity getUnite(Long uniteId) {

        if(Objects.nonNull(uniteId)) {
            return OrganigrammeEntity.builder().id(uniteId).build();
        }
        return null;
    }

    @Named("getAge")
    public Integer getAge(Date dateNaissance) {
        if(Objects.nonNull(dateNaissance)) {
            var anneeActuel = new Date().getYear()+1900;
            var anneeNaissance = dateNaissance.getYear()+1900;
            var diff = anneeActuel - anneeNaissance;
//        var nbre = 1000 * 60 * 60 * 24 * 365;
            return diff;
        }
       return 0;
    }

    @Named("getAnneeRetraite")
    public Integer getAnneeRetraite(AgentEntity agent) {
       if(Objects.nonNull(agent) && Objects.nonNull(agent.getDateNaissance())) {
           var anneeRetraite = agent.getDateNaissance().getYear()+1900;
           var ageRetraite = 60;
           anneeRetraite = anneeRetraite + ageRetraite;
           return anneeRetraite;
       }
        return null;
    }

    @Named("getUniteByCode")
    public UniteEntity getStructureByCode(String code) {
        return uniteRepository.findByCode(code)
                .orElseThrow(() -> new ResourceNotFoundException(MessageFormat.format("code unite {} n'existe pas", code)));
    }

    @Named("getEmploie")
    public String getEmploie(LabelEntity fonction){
        if (fonction == null) {
            return "";  // Retourne une chaîne vide si `unite` est nul
        }
        return fonction.getParent().getLibelle();
    }

    @Named("getPoste")
    public String getPoste(LabelEntity fonction){
        if (fonction == null) {
            return "";  // Retourne une chaîne vide si `unite` est nul
        }
        return fonction.getLibelle();
    }

    @Named("getUniteCode")
    public String getUniteCode(OrganigrammeEntity unite){
        if (unite == null) {
            return "";  // Retourne une chaîne vide si `unite` est nul
        }
        return unite.getCode();
    }
    @Named("getPosition")
    public String getPosition(Boolean position) {
        return Boolean.TRUE.equals(position) ? "En activité" : "Hors cadres";
    }

    @Named("getUnitePath")
    public String getUnitePath(OrganigrammeEntity unite) {
        if (unite == null) {
            return "";  // Retourne une chaîne vide si `unite` est nul
        }

        List<String> path = new ArrayList<>();
        OrganigrammeEntity currentOrganigramme = unite;

        // Parcours de l'organigramme pour créer le chemin
        while (currentOrganigramme != null) {
            path.add(0, currentOrganigramme.getCode());
            currentOrganigramme = currentOrganigramme.getOrganigramme();
        }

        // Ajouter le nom ou le code de l'unité actuelle
        if (unite.getName() != null) {
            path.add(unite.getName());
        } else if (unite.getCode() != null) {
            path.add(unite.getCode());
        }

        // Joindre sans ajouter de slash à la fin
        return String.join("/", path);
    }

}
