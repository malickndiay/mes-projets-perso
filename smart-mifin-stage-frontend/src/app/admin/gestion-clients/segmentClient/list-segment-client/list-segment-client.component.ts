import { Component, inject, QueryList, ViewChildren } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TableHeaderComponent } from "@component/table/table-header/table-header.component";
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { TableFooterComponent } from "@component/table/table-footer/table-footer.component";
import { NgbdSortableHeader, SortEvent } from "@core/directive/sortable.directive";
import { Observable } from "rxjs";
import { TableService } from "@core/service/table.service";
import {
  FormSegmentClientComponent
} from "@/app/admin/gestion-clients/segmentClient/form-segment-client/form-segment-client.component";


// ✅ Interface en dehors du composant
export interface SegmentClient {
  SegId: number;
  CodeSegment: string;
  LibelleSegment: string;
  DescriptionSegment?: string;
  CritereSegmentation: 'REVENU' | 'LOCALISATION' | 'ACTIVITE' | 'FIDELITE' | 'RISQUE';
  StatutSegment: 'ACTIF' | 'INACTIF';
  DateCreation: Date;
  NombreClients?: number; // ajout si tu l'utilises dans getMockSegments()
}


@Component({
  selector: 'app-list-segment-client',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    DatePipe,
    FormsModule,
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-segment-client.component.html',
  styleUrl: './list-segment-client.component.scss'
})
export class ListSegmentClientComponent {
  private readonly modalService = inject(NgbModal);

  segments$: Observable<SegmentClient[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<SegmentClient>>;

  constructor(public tableService: TableService<SegmentClient>) {
    this.segments$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockSegments(), 10);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach(header => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof SegmentClient;
    this.tableService.sortDirection = direction;
  }

  getStatutBadgeClass(statut: string): string {
    return statut === 'ACTIF' ? 'bg-success' : 'bg-secondary';
  }

  getCritereBadgeClass(critere: string): string {
    const classes: { [key: string]: string } = {
      'REVENU': 'bg-primary',
      'LOCALISATION': 'bg-info',
      'ACTIVITE': 'bg-warning',
      'FIDELITE': 'bg-purple',
      'RISQUE': 'bg-danger'
    };
    return classes[critere] || 'bg-secondary';
  }

  openAddSegmentModal(): void {
    const modalRef = this.modalService.open(FormSegmentClientComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau segment ajouté', result);
      }
    });
  }

  openEditSegmentModal(segment: SegmentClient): void {
    const modalRef = this.modalService.open(FormSegmentClientComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.segmentData = { ...segment };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Segment mis à jour', result);
      }
    });
  }

  deleteSegment(segment: SegmentClient): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le segment "${segment.LibelleSegment}" ?`)) {
      console.log('Segment supprimé:', segment);
    }
  }

  toggleSegmentStatus(segment: SegmentClient): void {
    const newStatus = segment.StatutSegment === 'ACTIF' ? 'INACTIF' : 'ACTIF';
    console.log('Changement statut segment:', segment.LibelleSegment, '->', newStatus);
  }

  exportToExcel(): void {
    console.log('Export Excel des segments en cours...');
  }

  viewSegmentDetails(segment: SegmentClient): void {
    console.log('Détails du segment:', segment);
  }

  private getMockSegments(): SegmentClient[] {
    return [
      {
        SegId: 1,
        CodeSegment: 'SEG001',
        LibelleSegment: 'Urbain - Informel',
        DescriptionSegment: 'Clients du secteur informel en milieu urbain, petits commerces et artisans',
        CritereSegmentation: 'ACTIVITE',
        StatutSegment: 'ACTIF',
        DateCreation: new Date('2023-01-15'),
        NombreClients: 245
      },
      {
        SegId: 2,
        CodeSegment: 'SEG002',
        LibelleSegment: 'Agriculteur/Rural',
        DescriptionSegment: 'Agriculteurs, éleveurs et clients en milieu rural',
        CritereSegmentation: 'LOCALISATION',
        StatutSegment: 'ACTIF',
        DateCreation: new Date('2023-02-20'),
        NombreClients: 189
      }
      // ... le reste de tes données mockées
    ];
  }
}
