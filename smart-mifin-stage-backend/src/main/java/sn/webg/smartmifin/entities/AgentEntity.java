    package sn.webg.smartmifin.entities;

    import lombok.*;
    import sn.webg.smartmifin.entities.audits.Auditable;
    import sn.webg.smartmifin.entities.enums.SexType;
    import sn.webg.smartmifin.entities.enums.SituationMatrimoniale;

    import javax.persistence.*;
    import java.io.Serializable;
    import java.util.Date;

    @Table(name = "agent")
    @Entity
    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    @ToString
    public class AgentEntity extends Auditable<Long> implements Serializable {

        private static final long serialVersionUID = -5387827484974552092L;
        @Id
        @GeneratedValue(strategy = GenerationType.AUTO)
        @Column(name = "agt_id")
        private Long id;

        @Column(name = "agt_matricule")
        private String matricule;

        @Column(name = "agt_nom")
        private String nom;

        @Column(name = "agt_prenom")
        private String prenom;

        @Column(name = "agt_sexe")
        @Enumerated(EnumType.STRING)
        private SexType sexe;

        @Column(name = "agt_situation_matrimoniale")
        @Enumerated(EnumType.STRING)
        private SituationMatrimoniale situationMatrimoniale;

        @Column(name = "agt_date_naissance")
        @Temporal(TemporalType.DATE)
        private Date dateNaissance;

        @Column(name = "agt_lieu_naissance")
        private String lieuNaissance;

        @Column(name = "agt_adresse")
        private String adresse;

        @Column(name = "agt_email")
        private String email;

        @Column(name = "agt_telephone")
        private String telephone;

        @Column(name="agt_src")
        private  String src;

        @Column(name = "agt_position")
        private Boolean position = true;

        @ManyToOne()
        @JoinColumn(name = "agt_linked_type_agent")
        private LabelEntity typeAgent;

        @ManyToOne()
        @JoinColumn(name = "agt_linked_unite")
        private OrganigrammeEntity unite;

        @ManyToOne()
        @JoinColumn(name = "agt_linked_fonction")
        private LabelEntity fonction;

    }
