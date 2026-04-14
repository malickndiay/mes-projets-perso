package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;

import javax.persistence.*;
import java.io.Serializable;

@Table(name = "fonction_unite")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConfigFonctionToUniteEntity extends Auditable<Long> implements Serializable {

    private static final long serialVersionUID = -5387827484974552092L;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "fu_id")
    private Long id;

    @Column(name = "fu_position")
    private Long position;

    @ManyToOne()
    @JoinColumn(name = "fu_linked_unite")
    private OrganigrammeEntity unite;

    @ManyToOne()
    @JoinColumn(name = "fu_linked_fonction")
    private LabelEntity fonction;
}
