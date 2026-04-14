









package sn.webg.smartmifin.models.responses;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;
import lombok.experimental.Accessors;
import sn.webg.smartmifin.entities.enums.TypeOperation;

import javax.persistence.Embeddable;
import java.util.Date;

@Data
@Builder
@Accessors(chain = true)
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Embeddable
@JsonInclude(value = JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AchiveUniteDto {
    private String ancienNom;
    private Date dateActuel;
    private String nomActuel;
    private Date heureActuel;
    private TypeOperation typeOperation;
}





