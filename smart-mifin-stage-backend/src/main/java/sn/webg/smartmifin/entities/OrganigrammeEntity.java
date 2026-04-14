package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;
import sn.webg.smartmifin.entities.enums.TypeOperation;
import sn.webg.smartmifin.models.responses.AchiveUniteDto;

import javax.persistence.*;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

@Table(name = "organigrammme")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class OrganigrammeEntity extends Auditable<Long> implements Serializable {
    private static final long serialVersionUID = -5387827484974552092L;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "org_id")
    private Long id;
    @Column(name = "org_name")
    private String name;
    @Column(name = "org_code")
    private String code;
    @JoinColumn(name = "org_typeUnite")
    @ManyToOne
    private TypeUniteEntity typeUnite;
    @ManyToOne
    private OrganigrammeEntity organigramme;
    @Column(name = "org_niveau")
    private Long niveau;
    @Enumerated(EnumType.STRING)
    private TypeOperation typeOperationArchive;
    @Column(name = "is_archived")
    private Boolean isArchived;
    @Column(name = "org_ordre")
    private Integer ordre;

    @ElementCollection
    @CollectionTable(name = "archive_unite", joinColumns = @JoinColumn(name = "org_id"))
    private List<AchiveUniteDto> archiveUnite = new ArrayList<>();


}
