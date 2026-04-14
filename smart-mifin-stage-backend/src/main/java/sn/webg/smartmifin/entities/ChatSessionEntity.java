package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;
import sn.webg.smartmifin.entities.enums.StatutChatSession;

import javax.persistence.*;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Table(name = "chat_session")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class ChatSessionEntity extends Auditable<Long> implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "session_id")
    private Long id;

    @Column(name = "session_nom_utilisateur", nullable = false, length = 150)
    private String nomUtilisateur;

    @Column(name = "session_email_utilisateur", length = 150)
    private String emailUtilisateur;

    @Column(name = "session_sujet", length = 255)
    private String sujet;

    @Enumerated(EnumType.STRING)
    @Column(name = "session_statut", length = 50)
    private StatutChatSession statut;

    @Column(name = "session_last_message_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date lastMessageAt;

    @Column(name = "session_messages_non_lus")
    private Integer messagesNonLus = 0;

    @OneToMany(mappedBy = "session", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @OrderBy("createdDate ASC")
    @Builder.Default
    private List<ChatMessageEntity> messages = new ArrayList<>();
}
