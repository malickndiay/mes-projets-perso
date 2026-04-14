package sn.webg.smartmifin.models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import lombok.experimental.Accessors;
import sn.webg.smartmifin.annotations.JournalAttribute;
import sn.webg.smartmifin.entities.LabelEntity;
import sn.webg.smartmifin.entities.enums.SexType;
import sn.webg.smartmifin.entities.enums.SituationMatrimoniale;

import java.io.Serializable;
import java.util.Date;

@Data
@Builder
@Accessors(chain = true)
@NoArgsConstructor
@AllArgsConstructor
@ToString
//exclure les propriétés ayant des valeurs nulles / vides ou par défaut.
@JsonInclude(value = JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AgentDTO implements Serializable {
    private static final long serialVersionUID = 1L;

    @Schema(description = "L'id technique, généré au moment de persister l'objet", accessMode = Schema.AccessMode.READ_ONLY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long id;
    @JournalAttribute
    private String matricule;
    @JournalAttribute
    private String nom;
    @JournalAttribute
    private String prenom;
    private String adresse;
    private String email;
    private String telephone;
    private SexType sexe;
    private SituationMatrimoniale situationMatrimoniale;
    private Date dateNaissance;
    private String lieuNaissance;
    private Boolean position;
    private  String src;
    private String unitepath;
    private LabelDTO typeAgent;

    @Schema(accessMode = Schema.AccessMode.READ_ONLY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private LabelEntity fonction;
    @Schema(accessMode = Schema.AccessMode.READ_ONLY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Integer age;
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Integer anneeRetraite;
    @Schema(accessMode = Schema.AccessMode.READ_ONLY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private OrganigrammeDTO unite;

    private Long fonctionId;
    private Long uniteId;
    private Long typeAgentId;

}
