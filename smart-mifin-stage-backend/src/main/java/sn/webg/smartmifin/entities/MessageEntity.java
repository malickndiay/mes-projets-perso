package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;
import sn.webg.smartmifin.entities.enums.StatutMessage;

import javax.persistence.*;
import java.io.Serializable;

@Table(name = "message")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class MessageEntity extends Auditable<Long> implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "message_id")
    private Long id;

    @Column(name = "msg_nom", nullable = false, length = 100)
    private String nom;

    @Column(name = "msg_prenom", length = 100)
    private String prenom;

    @Column(name = "msg_email", nullable = false, length = 150)
    private String email;

    @Column(name = "msg_telephone", length = 20)
    private String telephone;

    @Column(name = "msg_sujet", nullable = false, length = 255)
    private String sujet;

    @Column(name = "msg_contenu", columnDefinition = "TEXT", nullable = false)
    private String contenu;

    @Column(name = "msg_reponse", columnDefinition = "TEXT")
    private String reponse;

    @Enumerated(EnumType.STRING)
    @Column(name = "msg_statut", length = 50)
    private StatutMessage statut;

    @Column(name = "msg_lu")
    private Boolean lu = false;
}
