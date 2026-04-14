package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;

import javax.persistence.*;
import java.io.Serializable;

@Table(name = "structure")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StructureEntity extends Auditable<Long> implements Serializable {

    private static final long serialVersionUID = -5387827484974552092L;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "structure_id")
    private Long id;

    @Column(name = "structure_code")
    private String code;

    @Column(name = "structure_libelle")
    private String libelle;

    @JoinColumn(name = "structure_linked_typestructure")
    @ManyToOne
    private LabelEntity typeStructure;

    @Column(name = "structure_telephone")
    private Number telephone;

    @Column(name = "structure_pays")
    private String pays;

    @Column(name = "structure_regions")
    private String regions;

    @Column(name = "structure_ville")
    private String ville;

    @Column(name = "structure_adresse")
    private String adresse;

    @Column(name = "structure_nomContact")
    private String nomContact;

    @Column(name = "structure_email")
    private String email;

    @Column(name = "structure_fonctionContact")
    private String fonctionContact;

    @Column(name = "structure_commentaire", columnDefinition = "TEXT")
    private String description;

}
