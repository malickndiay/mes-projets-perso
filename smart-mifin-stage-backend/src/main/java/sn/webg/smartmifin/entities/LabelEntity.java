package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;
import sn.webg.smartmifin.entities.enums.ReferentielType;

import javax.persistence.*;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

@Table(name = "label")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LabelEntity extends Auditable<Long> implements Serializable {

    private static final long serialVersionUID = -5387827484974552092L;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "lab_id")
    private Long id;

    @Column(name = "lab_referentiel_type")
    @Enumerated(EnumType.STRING)
    private ReferentielType referentielType;

    @Column(name = "lab_code")
    private String code;

    @Column(name = "lab_label")
    private String libelle;

    @Column(name = "lab_description")
    private String description;

    @ManyToOne()
    @JoinColumn(name = "lab_type_competence")
    private LabelEntity typeCompetence;

    @Column(name = "lab_position")
    private Long position;

    @ManyToOne()
    @JoinColumn(name = "lab_parent")
    private LabelEntity parent;

    @Column(name = "lab_image_id")
    private Long imageId;

    @Column(name = "lab_icon_name")
    private String iconName;

    /**
     * Tags associés à cette sous-catégorie.
     * Chaque tag est un LabelEntity de type ReferentielType.TAG.
     * Permet la découverte automatique de ressources liées.
     */
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "label_tag",
            joinColumns = @JoinColumn(name = "lt_label_id"),
            inverseJoinColumns = @JoinColumn(name = "lt_tag_id")
    )
    @Builder.Default
    private List<LabelEntity> tags = new ArrayList<>();

}
