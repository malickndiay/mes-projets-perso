package sn.webg.smartmifin.entities;

import lombok.*;
import sn.webg.smartmifin.entities.audits.Auditable;
import sn.webg.smartmifin.entities.enums.CategoryDocument;

import javax.persistence.*;
import java.io.Serializable;
import java.util.Date;

@Table(name = "document")
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class DocumentEntity extends Auditable<Long> implements Serializable {
    private static final long serialVersionUID = -5387827484974552092L;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "doc_id")
    private Long id;

    @Column(name = "doc_libelle")
    private String libelle;

    @Column(name = "doc_author")
    private String author;

    @Column(name = "doc_src")
    private String path;

    @Column(name = "doc_description")
    private String description;

    @Column(name = "doc_date")
    @Temporal(TemporalType.DATE)
    private Date date;
    private Long categoryId;
    @Column(name = "doc_category")
    @Enumerated(EnumType.STRING)
    private CategoryDocument category;

    @Column(name = "doc_principal")
    @Builder.Default
    private Boolean principal = false;

    @ManyToOne
    @JoinColumn(name = "doc_linked_document_type")
    private LabelEntity documentType;

}
