









package sn.webg.smartmifin.models.responses;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;
import lombok.experimental.Accessors;
import sn.webg.smartmifin.models.AgentDTO;

import java.util.List;

@Data
@Builder
@Accessors(chain = true)
@NoArgsConstructor
@AllArgsConstructor
@ToString
@JsonInclude(value = JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AgentByUniteDTO {
    private String name;
    private List<AgentDTO> agent;
    private Long totalAgent;
    private Long niveauUnite;
}





