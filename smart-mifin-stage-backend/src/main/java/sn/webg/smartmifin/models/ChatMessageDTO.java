package sn.webg.smartmifin.models;

import lombok.*;

import java.util.Date;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageDTO {
    private Long id;
    private Long sessionId;
    private String expediteur;
    private String expediteurNom;
    private String contenu;
    private Boolean lu;
    private Date createdDate;
}
