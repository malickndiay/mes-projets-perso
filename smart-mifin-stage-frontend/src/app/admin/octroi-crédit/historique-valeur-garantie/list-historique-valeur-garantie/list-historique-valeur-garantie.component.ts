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
import { FormHistoriqueValeurGarantieComponent } from '../form-historique-valeur-garantie/form-historique-valeur-garantie.component';

// Interface pour typer l'historique de valeur de garantie (basée sur 3.07. VALEUR_GARANTIE_HISTORIQUE) [1]
export interface ValeurGarantieHistorique {
  id: string; // VGH_ID
  garantiePretId: string; // GPT_ID
  garantiePretRef: string; // Réf. Garantie liée (Mocké)
  dateEvaluation: Date; // VGH_DATE_EVALUATION
  valeurMarche: number; // VGH_VALEUR_MARCHE
  valeurLiquidation: number; // VGH_VALEUR_LIQUIDATION
  evaluateurId: number; // VGH_EVALUATEUR_ID
  evaluateurNom: string;
  supportDocumentaire: string; // VGH_SUPPORT_DOCUMENTAIRE
  motifReevaluation: 'Loi' | 'Degradation' | 'Revision' | 'Liquidation'; // VGH_MOTIF_REEVALUATION
}

@Component({
  selector: 'app-list-historique-valeur-garantie',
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
  templateUrl: './list-historique-valeur-garantie.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListHistoriqueValeurGarantieComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  historiques$: Observable<ValeurGarantieHistorique[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<ValeurGarantieHistorique>>;

  constructor(public tableService: TableService<ValeurGarantieHistorique>) {
    this.historiques$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockHistoriqueValeur(), 20);
  }

  /**
   * Gère l'événement de tri du tableau.
   */
  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof ValeurGarantieHistorique;
    this.tableService.sortDirection = direction;
  }

  // --- Fonctions utilitaires (badges, modales, etc.) ---
  getMotifLibelle(code: string): string {
    const motifs: { [key: string]: string } = {
      'Loi': 'Exigé par la loi',
      'Degradation': 'Dégradation du bien',
      'Revision': 'Révision annuelle',
      'Liquidation': 'Liquidation imminente'
    };
    return motifs[code] || 'Inconnu';
  }

  getMotifBadgeClass(code: string): string {
    const classes: { [key: string]: string } = {
      'Loi': 'bg-primary',
      'Degradation': 'bg-danger',
      'Revision': 'bg-info',
      'Liquidation': 'bg-warning'
    };
    return classes[code] || 'bg-secondary';
  }

  openAddEvaluationModal(size?: any): void {
    const modalRef = this.modalService.open(FormHistoriqueValeurGarantieComponent, { size: size ?? 'lg', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle évaluation ajoutée', result);
        //this.tableService.addItem(result);
      }
    });
  }

  openEditEvaluationModal(historique: ValeurGarantieHistorique): void {
    const modalRef = this.modalService.open(FormHistoriqueValeurGarantieComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.historiqueData = { ...historique };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Évaluation mise à jour', result);
        //this.tableService.updateItem(result, 'id');
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormHistoriqueValeurGarantieComponent, { size: 'md', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Filtres appliqués', result);
        //this.tableService.filterItems(result);
      }
    }, () => {
      // Annulation de la recherche
    });
  }

  viewDetails(historique: ValeurGarantieHistorique): void {
    console.log('Voir détails de l\'historique:', historique);
  }

  // --- Données Mockées (basées sur le Jeu de Données 3.07) [3] ---
  private getMockHistoriqueValeur(): any[] {
    return [
      {
        id: 'VH001',
        garantiePretId: 'GP003',
        garantiePretRef: 'GP003 (Nantissement Véhicule)',
        dateEvaluation: new Date('2024-03-01'),
        valeurMarche: 15000000,
        valeurLiquidation: 12000000,
        evaluateurId: 401,
        evaluateurNom: 'Expert Mandaté 1',
        supportDocumentaire: 'RAP-VEH-2024-03-A',
        motifReevaluation: 'Revision'
      },
      {
        id: 'VH002',
        garantiePretId: 'GP003',
        garantiePretRef: 'GP003 (Nantissement Véhicule)',
        dateEvaluation: new Date('2025-03-01'),
        valeurMarche: 13500000,
        valeurLiquidation: 10800000,
        evaluateurId: 401,
        evaluateurNom: 'Expert Mandaté 1',
        supportDocumentaire: 'RAP-VEH-2025-03-A',
        motifReevaluation: 'Loi'
      },
      {
        id: 'VH003',
        garantiePretId: 'GP004',
        garantiePretRef: 'GP004 (Hypothèque Immeuble)',
        dateEvaluation: new Date('2023-10-15'),
        valeurMarche: 45000000,
        valeurLiquidation: 36000000,
        evaluateurId: 402,
        evaluateurNom: 'Agent Risque DUPONT',
        supportDocumentaire: 'ACTE-NOT-987-EVAL',
        motifReevaluation: 'Revision'
      }
    ];
  }
}
