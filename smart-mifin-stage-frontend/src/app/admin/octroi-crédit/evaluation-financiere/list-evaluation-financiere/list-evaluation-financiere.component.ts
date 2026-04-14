import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
// Les imports des composants/services d'architecture sont basés sur agent.pdf
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormEvaluationFinanciereComponent } from '../form-evaluation-financiere/form-evaluation-financiere.component';
import { Router } from '@angular/router';
// Utilisation de 'any' pour éviter l'import du modèle EvaluationFinanciere
type EvaluationFinanciere = any;

@Component({
  selector: 'app-list-evaluation-financiere',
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
    FormEvaluationFinanciereComponent
  ],
  templateUrl: './list-evaluation-financiere.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListEvaluationFinanciereComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  evaluations$: Observable<EvaluationFinanciere[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<EvaluationFinanciere>>;

  constructor(public tableService: TableService<EvaluationFinanciere> ,  private router: Router,) {
    this.evaluations$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    // Initialisation avec les données mockées [3]
    this.tableService.setItems(this.getMockEvaluations(), 20);
  }

  onSort(event: SortEvent<any>) {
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

  getScoreBadgeClass(score: string): string {
    // Basé sur le style KYC/Statut de l'Agent [7]
    if (score?.startsWith('A')) return 'bg-success';
    if (score?.startsWith('B')) return 'bg-primary';
    if (score?.startsWith('C')) return 'bg-info';
    if (score?.startsWith('D')) return 'bg-warning';
    if (score?.startsWith('E')) return 'bg-danger';
    return 'bg-secondary';
  }

  getConformiteClass(conformite: boolean): string {
    return conformite ? 'bg-success' : 'bg-danger';
  }

  openAddEvaluationModal(size?: any): void {
    const modalRef = this.modalService.open(FormEvaluationFinanciereComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.componentInstance.isEditMode = false;
    modalRef.result.then((result: EvaluationFinanciere) => {
      if (result) {
        console.log('Nouvelle évaluation ajoutée', result);

      }
    });
  }

  openEditEvaluationModal(evaluation: EvaluationFinanciere): void {
    const modalRef = this.modalService.open(FormEvaluationFinanciereComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.evaluationData = { ...evaluation };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result: EvaluationFinanciere) => {
      if (result) {
        console.log('Évaluation mise à jour', result);

      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormEvaluationFinanciereComponent, { size: 'lg', backdrop: 'static' });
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

  viewEvaluation(evaluation: EvaluationFinanciere): void {
    console.log('Voir détails de l\'évaluation:', evaluation);
  }

  exportToExcel(): void {
    console.log('Export Excel des évaluations financières...');
  }

  // --- Données Mockées (basées sur le Jeu de Données 3.02 [3]) ---
  private getMockEvaluations(): EvaluationFinanciere[] {
    return [
      {
        id: 'EV001',
        dcrId: 'DR001',
        clientNom: 'DIOP Amadou', // DR001 [1]
        mtcId: 1,
        methodeNom: 'Analyse 5C', // MTC_ID 1 [3]
        revenuMensuelEstime: 150000,
        depensesMensuellesEstimees: 75000,
        capaciteRemboursementCalculee: 75000,
        ratioDetteRevenu: 0.25,
        ratioCouvertureAnnuites: 2.1,
        fluxTresorerieProjete: 'Flux positif stable (Vendeur de rue)',
        scoreQualiteProjet: 'A - Excellent',
        conformiteBic: true,
        detailBic: undefined,
        dateEvaluation: new Date('2024-06-26'),
      },
      {
        id: 'EV002',
        dcrId: 'DR002',
        clientNom: 'AgriPro Senegal SARL', // DR002 [1]
        mtcId: 2,
        methodeNom: 'Cash-flow projeté', // MTC_ID 2 [3]
        revenuMensuelEstime: 5000000,
        depensesMensuellesEstimees: 5150000,
        capaciteRemboursementCalculee: -150000,
        ratioDetteRevenu: 0.60,
        ratioCouvertureAnnuites: 0.8,
        fluxTresorerieProjete: 'Négatif T1/T2 dû aux investissements',
        scoreQualiteProjet: 'D - À Risque',
        conformiteBic: false,
        detailBic: 'Incident de paiement sur ancien prêt matériel (BIC Négatif)',
        dateEvaluation: new Date('2024-06-25'),
      },
      {
        id: 'EV003',
        dcrId: 'DR003',
        clientNom: 'BITEGHE', // DR003 [1]
        mtcId: 1,
        methodeNom: 'Analyse 5C', // MTC_ID 1 [3]
        revenuMensuelEstime: 60000,
        depensesMensuellesEstimees: 20000,
        capaciteRemboursementCalculee: 40000,
        ratioDetteRevenu: 0.10,
        ratioCouvertureAnnuites: 3.5,
        fluxTresorerieProjete: 'Très stable, faibles montants',
        scoreQualiteProjet: 'B - Très Bon',
        conformiteBic: true,
        detailBic: undefined,
        dateEvaluation: new Date('2024-06-27'),
      }
    ];
  }

  suivieScoring(id:any) {
    localStorage.setItem('idScoring',id);
    this.router.navigateByUrl('admin/octroi-credit/scoring-client');
  }

  suivieScoring1(id:any) {
    localStorage.setItem('idScoring',id);
    this.router.navigateByUrl('admin/octroi-credit/demande-credit');
  }

  suivieScoring2(id:any) {
    localStorage.setItem('idScoring',id);
    this.router.navigateByUrl('admin/octroi-credit/avis-conformite-risque');
  }
}
