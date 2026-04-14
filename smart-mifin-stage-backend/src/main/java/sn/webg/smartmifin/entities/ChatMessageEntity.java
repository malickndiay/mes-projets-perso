package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;

import javax.persistence.*;
import java.io.Serializable;

@Table(name = "chat_message")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "session")
public class ChatMessageEntity extends Auditable<Long> implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "chat_message_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    private ChatSessionEntity session;

    @Column(name = "chat_msg_expediteur", nullable = false, length = 50)
    private String expediteur; // "UTILISATEUR" ou "AGENT"

    @Column(name = "chat_msg_contenu", columnDefinition = "TEXT", nullable = false)
    private String contenu;

    @Column(name = "chat_msg_lu")
    private Boolean lu = false;

    @Column(name = "chat_msg_expediteur_nom", length = 150)
    private String expediteurNom;
}
