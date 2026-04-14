import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
// Imports basés sur l'architecture Agent [24]
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormScoringClientComponent } from '../form-scoring-client/form-scoring-client.component';
// Utilisation de 'any' pour éviter l'import du modèle
type ScoringClient = any;

@Component({
  selector: 'app-list-scoring-client',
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
    FormScoringClientComponent
  ],
  templateUrl: './list-scoring-client.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListScoringClientComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  scorings$: Observable<ScoringClient[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<ScoringClient>>;

  constructor(public tableService: TableService<ScoringClient>) {
    this.scorings$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    // Initialisation avec les données mockées
    this.tableService.setItems(this.getMockScorings(), 20);
  }

  onSort(event: SortEvent<any>) { // Basé sur onSort de ListClientComponent [25]
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column;
    this.tableService.sortDirection = direction;
  }

  // --- Fonctions utilitaires (badges, modales, etc.) ---

  getCategoryBadgeClass(category: string): string {
    // Basé sur SCR_CATEGORIE_RISQUE [2] et le style de ListClientComponent [26]
    const classes: { [key: string]: string } = {
      'A': 'bg-success', // Faible risque
      'B': 'bg-primary',
      'C': 'bg-warning', // Risque modéré
      'D': 'bg-danger' // Risque élevé
    };
    return classes[category] || 'bg-secondary';
  }

  openAddScoringModal(size?: any): void {
    const modalRef = this.modalService.open(FormScoringClientComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.componentInstance.isEditMode = false;
    modalRef.result.then((result: ScoringClient) => {
      if (result) {
        console.log('Nouveau scoring ajouté', result);

      }
    });
  }

  openEditScoringModal(scoring: ScoringClient): void {
    const modalRef = this.modalService.open(FormScoringClientComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.scoringData = { ...scoring };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result: ScoringClient) => {
      if (result) {
        console.log('Scoring mis à jour', result);

      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormScoringClientComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.result.then((criteria: any) => {
      if (criteria) {
        this.performSearch(criteria);
      }
    });
  }

  performSearch(criteria: any): void {
    console.log('Critères de recherche appliqués:', criteria);

  }

  viewScoring(scoring: ScoringClient): void {
    console.log('Voir détails du scoring:', scoring);
  }

  exportToExcel(): void {
    console.log('Export Excel des scorings clients...');
  }

  // --- Données Mockées (basées sur le Jeu de Données 3.03) [2, 27] ---
  private getMockScorings(): ScoringClient[] {
    return [
      {
        id: 'S001',
        dcrId: 'DR001',
        clientNom: 'DIOP Amadou',
        modeleUtilise: 'Score Interne V2.1',
        noteFinale: 750, // SCR_NOTE_FINALE
        probabiliteDefaut: 0.05, // SCR_PROBABILITE_DEFAUT
        categorieRisque: 'A', // SCR_CATEGORIE_RISQUE
        raisonsDuScore: 'Ancienneté client, faible endettement',
        actionRecommandee: 'Approbation Manuelle',
        dateCalcul: new Date('2024-06-25'),
      },
      {
        id: 'S002',
        dcrId: 'DR002',
        clientNom: 'AgriPro Senegal SARL',
        modeleUtilise: 'Score Interne V2.1',
        noteFinale: 420,
        probabiliteDefaut: 0.35,
        categorieRisque: 'D',
        raisonsDuScore: 'PD élevée, incident BIC, capacité de remboursement négative (EV002)',
        actionRecommandee: 'Rejeter',
        dateCalcul: new Date('2024-06-25'),
      },
      {
        id: 'S003',
        dcrId: 'DR003',
        clientNom: 'BITEGHE',
        modeleUtilise: 'Score Interne V2.1',
        noteFinale: 800,
        probabiliteDefaut: 0.03,
        categorieRisque: 'A',
        raisonsDuScore: 'Petit montant, bonne capacité de remboursement (EV003)',
        actionRecommandee: 'Approbation Automatique',
        dateCalcul: new Date('2024-06-27'),
      }
    ];
  }
}
