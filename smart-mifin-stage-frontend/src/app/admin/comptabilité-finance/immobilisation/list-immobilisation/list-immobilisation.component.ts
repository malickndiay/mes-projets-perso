import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormImmobilisationComponent } from '../form-immobilisation/form-immobilisation.component';

export interface Immobilisation {
  id: string; // IMM_ID [1]
  nom: string; // IMM_NOM [1]
  dateAcquisition: Date; // IMM_DATE_ACQUISITION [1]
  coutAcquisition: number; // IMM_COUT_ACQUISITION [4]
  dureeUtilite: number; // IMM_DUREE_UTILITE_ANNEES [4]
  tauxAmortissement: number; // IMM_TAUX_AMORTISSEMENT [4]
  valeurResiduelle: number; // IMM_VALEUR_RESIDUELLE [4]
  amortissementCumule: number; // IMM_AMORTISSEMENT_CUMULE [4]
  statut: 'En service' | 'Cédé' | 'Réformé' | 'Mis au rebut'; // IMM_STATUT [4]
  agence: string; // Représentation de IMM_AGENCE_ID [5]
  dateCession?: Date; // IMM_DATE_CESSION [5]
  prixVente?: number; // IMM_PRIX_VENTE [5]
}

@Component({
  selector: 'app-list-immobilisation',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    DatePipe,
    DecimalPipe,
    FormsModule,
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-immobilisation.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListImmobilisationComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  immobilisations$: Observable<Immobilisation[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<Immobilisation>>;

  constructor(public tableService: TableService<Immobilisation>) {
    this.immobilisations$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockImmobilisations(), 20);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof Immobilisation;
    this.tableService.sortDirection = direction;
  }

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'En service': 'bg-success',
      'Cédé': 'bg-danger',
      'Réformé': 'bg-warning',
      'Mis au rebut': 'bg-secondary'
    };
    return classes[statut] || 'bg-secondary';
  }

  openAddImmoModal(size?: any): void {
    const modalRef = this.modalService.open(FormImmobilisationComponent, { size: size ?? 'lg', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle immobilisation ajoutée', result);
      }
    });
  }

  openEditImmoModal(immobilisation: Immobilisation): void {
    const modalRef = this.modalService.open(FormImmobilisationComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.immoData = { ...immobilisation };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Immobilisation mise à jour', result);
      }
    });
  }

  openSearchModal(): void {
  }

  viewImmobilisation(immobilisation: Immobilisation): void {
    console.log('Voir détails de l\'immobilisation:', immobilisation);
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }

  private getMockImmobilisations(): Immobilisation[] {
    return [
      {
        id: 'IM001',
        nom: 'Serveur Principal',
        dateAcquisition: new Date('2023-01-01'),
        coutAcquisition: 5000000,
        dureeUtilite: 5,
        tauxAmortissement: 20.0,
        valeurResiduelle: 0,
        amortissementCumule: 1500000,
        statut: 'En service',
        agence: 'Siège Central Dakar',
      },
      {
        id: 'IM002',
        nom: 'Mobilier Bureau A1',
        dateAcquisition: new Date('2024-03-01'),
        coutAcquisition: 500000,
        dureeUtilite: 10,
        tauxAmortissement: 10.0,
        valeurResiduelle: 50000,
        amortissementCumule: 15000,
        statut: 'En service',
        agence: 'Agence Thiès',
      },
      {
        id: 'IM003',
        nom: 'Véhicule 4x4 (Cédé)',
        dateAcquisition: new Date('2022-06-01'),
        coutAcquisition: 15000000,
        dureeUtilite: 5,
        tauxAmortissement: 20.0,
        valeurResiduelle: 0,
        amortissementCumule: 6000000,
        statut: 'Cédé',
        agence: 'Agence Ziguinchor',
        dateCession: new Date('2024-06-01'),
        prixVente: 9000000
      },
      {
        id: 'IM004',
        nom: 'Ordinateur Portable Agent 105',
        dateAcquisition: new Date('2024-01-20'),
        coutAcquisition: 450000,
        dureeUtilite: 3,
        tauxAmortissement: 33.33,
        valeurResiduelle: 10000,
        amortissementCumule: 50000,
        statut: 'En service',
        agence: 'Agence Kaolack',
      },
      {
        id: 'IM005',
        nom: 'Imprimante Multifonction',
        dateAcquisition: new Date('2023-05-10'),
        coutAcquisition: 150000,
        dureeUtilite: 5,
        tauxAmortissement: 20.0,
        valeurResiduelle: 10000,
        amortissementCumule: 35000,
        statut: 'Réformé',
        agence: 'Siège Central Dakar',
      }
    ];
  }
}
