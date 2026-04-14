package sn.webg.smartmifin.models;

import lombok.*;
import sn.webg.smartmifin.entities.enums.StatutChatSession;

import java.util.Date;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatSessionDTO {
    private Long id;
    private String nomUtilisateur;
    private String emailUtilisateur;
    private String sujet;
    private StatutChatSession statut;
    private Date lastMessageAt;
    private Integer messagesNonLus;
    private Date createdDate;
    private List<ChatMessageDTO> messages;
}
