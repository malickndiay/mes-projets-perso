package sn.webg.smartmifin.models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import lombok.experimental.Accessors;
import sn.webg.smartmifin.annotations.JournalAttribute;
import sn.webg.smartmifin.entities.enums.TypeOperation;
import sn.webg.smartmifin.models.responses.AchiveUniteDto;

import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;
import java.io.Serializable;
import java.util.List;

@Data
@Builder
@Accessors(chain = true)
@NoArgsConstructor
@AllArgsConstructor
@ToString
//exclure les propriétés ayant des valeurs nulles / vides ou par défaut.
@JsonInclude(value = JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class OrganigrammeDTO implements Serializable {

    @Schema(description = "L'id technique, généré au moment de persister l'objet", accessMode = Schema.AccessMode.READ_ONLY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    @JournalAttribute
    private Long id;
    @NotNull
    @NotEmpty
    @Schema(description = "Name of organigramme")
    private String name;
    private String code;
    @Schema(accessMode = Schema.AccessMode.READ_ONLY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private TypeUniteDTO typeUnite;
    private Long typeUniteId;
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private OrganigrammeDTO organigramme;
    private Long niveau;
    private Integer ordre;
    private Boolean isArchived;
    private TypeOperation typeOperationArchive;
    private  List<AchiveUniteDto> archiveUnite;



}
