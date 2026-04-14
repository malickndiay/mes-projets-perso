import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';

// Importation des composants et services partagés
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service'
import {
  ComiteCreditDecision,
  FormComiteCreditDecisionComponent,
} from '../form-comite-credit-decision/form-comite-credit-decision.component'

@Component({
  selector: 'app-list-comite-credit-decision',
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
  templateUrl: './list-comite-credit-decision.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListComiteCreditDecisionComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  // Observables pour le template
  decisions$: Observable<ComiteCreditDecision[]>;
  total$: Observable<number>;

  // Référence aux en-têtes de colonne pour le tri
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<ComiteCreditDecision>>;

  constructor(public tableService: TableService<ComiteCreditDecision>) {
    this.decisions$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockComiteCreditDecisions(), 20);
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
    this.tableService.sortColumn = column as keyof ComiteCreditDecision;
    this.tableService.sortDirection = direction;
  }

  // --- Fonctions utilitaires (badges, modales, etc.) ---
  getDecisionBadgeClass(typeDecision: string): string {
    const classes: { [key: string]: string } = {
      'Validation': 'bg-success',
      'Rejet': 'bg-danger',
      'Escalade': 'bg-warning',
      'Demande d\'information complémentaire': 'bg-info'
    };
    return classes[typeDecision] || 'bg-secondary';
  }

  openAddDecisionModal(size?: any): void {
    const modalRef = this.modalService.open(FormComiteCreditDecisionComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {

        console.log('Nouvelle décision ajoutée', result);
      }
    });
  }

  openEditDecisionModal(decision: ComiteCreditDecision): void {
    const modalRef = this.modalService.open(FormComiteCreditDecisionComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.decisionData = { ...decision };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {

        console.log('Décision mise à jour', result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormComiteCreditDecisionComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.result.then((result) => {
      if (result) {

        console.log('Recherche appliquée', result);
      }
    });
  }

  viewDecision(decision: ComiteCreditDecision): void {
    console.log('Voir détails de la décision:', decision);
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }

  // --- Données Mockées (basées sur le Jeu de Données 3.04 [67, 68]) ---
  private getMockComiteCreditDecisions(): ComiteCreditDecision[] {
    return [
      {
        ccdId: 'CC001',
        dcrId: 'DR001',
        nomDemandeCredit: 'Crédit Agricole Saisonnier',
        nivId: 1,
        nomNiveau: 'Agent de Crédit',
        typeDecision: 'Validation',
        dateDecision: new Date('2024-06-25T11:00:00'),
        utilisateurId: 201,
        nomUtilisateur: 'Agent Ndiaye',
        montantAutorise: 1000000,
        motifDecision: 'Conformité au scoring et politique produit.',
        verificationConflit: true,
        pieceJustificative: 'Formulaire de validation interne',
      },
      {
        ccdId: 'CC002',
        dcrId: 'DR001',
        nomDemandeCredit: 'Crédit Agricole Saisonnier',
        nivId: 2,
        nomNiveau: 'Chef d\'Agence',
        typeDecision: 'Validation',
        dateDecision: new Date('2024-06-25T14:30:00'),
        utilisateurId: 305,
        nomUtilisateur: 'Chef Diouf',
        montantAutorise: 1000000,
        motifDecision: 'Confirmation de la recommandation de l\'agent.',
        verificationConflit: true,
        pieceJustificative: 'PV Agence 2024-06-25',
      },
      {
        ccdId: 'CC003',
        dcrId: 'DR002',
        nomDemandeCredit: 'Crédit Équipement',
        nivId: 1,
        nomNiveau: 'Agent de Crédit',
        typeDecision: 'Rejet',
        dateDecision: new Date('2024-06-25T10:00:00'),
        utilisateurId: 205,
        nomUtilisateur: 'Agent Traoré',
        montantAutorise: 0,
        motifDecision: 'Le ratio de couverture des annuités est insuffisant (dépasse 0.50).',
        verificationConflit: true,
        pieceJustificative: 'Note de dérogation DGA',

      },
      {
        ccdId: 'CC004',
        dcrId: 'DR003',
        nomDemandeCredit: 'Crédit Éducation',
        nivId: 3,
        nomNiveau: 'Comité Central',
        typeDecision: 'Escalade',
        dateDecision: new Date('2024-06-20T10:00:00'),
        utilisateurId: 401,
        nomUtilisateur: 'Directeur SOW',
        montantAutorise: 50000,
        motifDecision: 'Nécessite une dérogation sur la garantie fournie.',
        verificationConflit: true,
        pieceJustificative: 'Note de dérogation DGA',
      },
    ];
  }
}
