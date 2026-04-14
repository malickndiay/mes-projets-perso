package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;

import javax.persistence.*;
import java.io.Serializable;

@Table(name = "typeUnite")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TypeUniteEntity extends Auditable<Long> implements Serializable {
    private static final long serialVersionUID = -5387827484974552092L;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "typ_id")
    private Long id;
    @Column(name = "typ_name")
    private String libelle;
    @Column(name = "typ_code")
    private String code;
    @ManyToOne
    private TypeUniteEntity parent;
}
