package sn.webg.smartmifin.models;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import sn.webg.smartmifin.entities.enums.CategorieAlerte;
import sn.webg.smartmifin.entities.enums.Priority;
import sn.webg.smartmifin.entities.enums.TypeAlerte;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;
import java.util.Set;

@Data
public class TemplateDto {
    @Schema(description = "L'id technique, généré au moment de persister l'objet", accessMode = Schema.AccessMode.READ_ONLY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long id;

    private String libelle;

    @NotNull
    private TypeAlerte typeAlerte;

    @NotNull
    private CategorieAlerte categorieAlerte;

    @NotNull
    private Priority priority;

    private Long deadlines;

    private boolean sendMail;

    private boolean sendSms;

    @NotBlank
    private String message;

    private Set<ProfileDTO> profiles;

    private Set<Long> userIds;

    @NotNull
    @NotEmpty
    private Set<Long> profileIds;
}
