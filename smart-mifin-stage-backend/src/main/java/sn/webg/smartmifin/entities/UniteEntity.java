package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;
import sn.webg.smartmifin.entities.enums.TypeUnite;

import javax.persistence.*;
import java.io.Serializable;
import java.util.Objects;

@Table(name = "unite")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UniteEntity extends Auditable<Long> implements Serializable {
    private static final long serialVersionUID = -5387827484974552092L;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "str_id")
    private Long id;

    @Column(name = "str_code")
    private String code;

    @Column(name = "str_nom")
    private String nom;

    @Column(name = "str_address", columnDefinition = "TEXT")
    private String address;

    @Column(name = "str_attitude")
    private Double attitude;

    @Column(name = "str_longitude")
    private Double longitude;

    @Enumerated(EnumType.STRING)
    @Column(name = "str_type_unite")
    private TypeUnite typeUnite;

    @ManyToOne()
    @JoinColumn(name = "usr_linked_tutelle")
    private UniteEntity tutelle;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        UniteEntity that = (UniteEntity) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
