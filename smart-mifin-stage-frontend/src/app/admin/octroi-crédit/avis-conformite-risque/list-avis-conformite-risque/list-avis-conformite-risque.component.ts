import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';

// Importation des composants et services partagés
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormAvisConformiteRisqueComponent, AvisConformiteRisque } from '../form-avis-conformite-risque/form-avis-conformite-risque.component';

@Component({
  selector: 'app-list-avis-conformite-risque',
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
  templateUrl: './list-avis-conformite-risque.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListAvisConformiteRisqueComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  // Observables pour le template
  avis$: Observable<AvisConformiteRisque[]>;
  total$: Observable<number>;

  // Référence aux en-têtes de colonne pour le tri
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<AvisConformiteRisque>>;

  constructor(public tableService: TableService<AvisConformiteRisque>) {
    this.avis$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockAvisConformiteRisques(), 20);
  }

  /**
   * Gère l'événement de tri du tableau.
   * @param event L'événement de tri
   */
  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof AvisConformiteRisque;
    this.tableService.sortDirection = direction;
  }

  // --- Fonctions utilitaires (badges, modales, etc.) ---
  getAvisBadgeClass(avisFinal: string, conforme: boolean): string {
    if (!conforme) {
      return 'bg-danger'; // Non conforme est toujours rouge
    }
    const classes: { [key: string]: string } = {
      'Favorable': 'bg-success', // [3]
      'Réserves': 'bg-warning',
      'Défavorable': 'bg-danger' // Même si l'avis est Défavorable, c'est grave.
    };
    return classes[avisFinal] || 'bg-secondary';
  }

  openAddAvisModal(size?: any): void {
    const modalRef = this.modalService.open(FormAvisConformiteRisqueComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
       // this.tableService.addItem(result);
        console.log('Nouvel avis ajouté', result);
      }
    });
  }

  openEditAvisModal(avis: AvisConformiteRisque): void {
    const modalRef = this.modalService.open(FormAvisConformiteRisqueComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.avisData = { ...avis };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
       // this.tableService.updateItem(result.acrId, result);
        console.log('Avis mis à jour', result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormAvisConformiteRisqueComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.result.then((result) => {
      if (result) {
       // this.tableService.filterItems(result);
        console.log('Recherche appliquée', result);
      }
    });
  }

  viewAvis(avis: AvisConformiteRisque): void {
    console.log('Voir détails de l\'avis de conformité:', avis);
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }

  // --- Données Mockées (basées sur le Jeu de Données 3.05) [3, 6] ---
  private getMockAvisConformiteRisques(): any[] {
    return [
      {
        acrId: 'RC001',
        dcrId: 'DR001',
        nomDemandeCredit: 'Crédit Agricole Saisonnier',
        acrDateControle: new Date('2024-06-25T10:00:00'),
        acrControleType: 'TEG/Usure', // [3]
        acrResultatConforme: true, // VRAI [3]
        acrDetailViolation: null,
        acrPlafondReglementaireVerifie: 25.0, // [3] (Plafond Usure)
        acrCalculTeg: 14.5, // [3]
        acrSeuilUsureApplicable: 25.0, // [3]
        acrAvisFinal: 'Favorable', // [3]
      },
      {
        acrId: 'RC002',
        dcrId: 'DR001',
        nomDemandeCredit: 'Crédit Agricole Saisonnier',
        acrDateControle: new Date('2024-06-25T10:05:00'),
        acrControleType: 'Plafond Prudentiel', // [6]
        acrResultatConforme: true, // VRAI [6]
        acrDetailViolation: null,
        acrPlafondReglementaireVerifie: 50000000, // [6]
        acrCalculTeg: 14.5, // Non pertinent pour ce contrôle, mais donné dans la source [6]
        acrSeuilUsureApplicable: null,
        acrAvisFinal: 'Favorable', // [6]
      },
      {
        acrId: 'RC003',
        dcrId: 'DR002',
        nomDemandeCredit: 'Crédit Équipement',
        acrDateControle: new Date('2024-06-25T11:00:00'),
        acrControleType: 'TEG/Usure', // [6]
        acrResultatConforme: false, // FAUX [6]
        acrDetailViolation: "Le TEG calculé (28.0%) est supérieur au seuil d'usure légal (25.0%)",
        acrPlafondReglementaireVerifie: 25.0, // [6] (Plafond Usure)
        acrCalculTeg: 28.0, // [6]
        acrSeuilUsureApplicable: 25.0, // [6]
        acrAvisFinal: 'Défavorable', // [6]
      },
      {
        acrId: 'RC004',
        dcrId: 'DR003',
        nomDemandeCredit: 'Crédit Éducation',
        acrDateControle: new Date('2024-06-26T09:00:00'),
        acrControleType: 'Assurance obligatoire',
        acrResultatConforme: true,
        acrDetailViolation: null,
        acrPlafondReglementaireVerifie: null,
        acrCalculTeg: undefined,
        acrSeuilUsureApplicable: null,
        acrAvisFinal: 'Favorable',
      },
    ];
  }
}
