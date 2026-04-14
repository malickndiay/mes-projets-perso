package sn.webg.smartmifin.models;

import lombok.*;
import sn.webg.smartmifin.entities.enums.StatutMessage;

import java.util.Date;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MessageDTO {
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String telephone;
    private String sujet;
    private String contenu;
    private String reponse;
    private StatutMessage statut;
    private Boolean lu;
    private Date createdDate;
    private Date lastModifiedDate;
}
