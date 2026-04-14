import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
// NgbPaginationModule ajouté pour gérer la pagination sans service externe

// Composants et directives réutilisés

import { FormPlanComptableComponent } from '../form-plan-comptable/form-plan-comptable.component';
import { TableHeaderComponent } from '@component/table/table-header/table-header.component'
import {
  NgbdSortableHeader,
  SortEvent,
} from '@core/directive/sortable.directive'


type SortColumn = keyof PlanComptable | '';
export interface PlanComptable {
  pccId: number;
  pccLibelle: string;
  pccClasse: number;
  pccCategorie: 'Bilan (Actif)' | 'Bilan (Passif)' | 'Résultat (Charges)' | 'Résultat (Produits)';
  pccNature: 'Débit' | 'Crédit';
  pccDateCreation: Date;
  pccAgenceRestriction: boolean;
}


@Component({
  selector: 'app-list-plan-comptable',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    DecimalPipe,
    FormsModule,
    NgbDropdownModule,
    NgbPaginationModule, // Utilisé pour la pagination interne
    TableHeaderComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-plan-comptable.component.html',
  styles: ``,
  providers: [DecimalPipe] // Conservation de DecimalPipe pour le formatage
})
export class ListPlanComptableComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  // --- Gestion d'état interne (remplace TableService) ---
  private _allPCCs: PlanComptable[] = [];
  public displayPCCs: PlanComptable[] = [];
  public totalPCCs: number = 0;

  // État de pagination et tri
  page = 1;
  pageSize = 10;
  sortColumn: SortColumn = '';
  sortDirection = '';
  filterTerm: any = {}; // Filtres appliqués

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<PlanComptable>>;

  constructor() {}

  ngOnInit(): void {
    this._allPCCs = this.getMockPCC();
    this.totalPCCs = this._allPCCs.length;
    this._refreshData();
  }

  // Logique principale de tri, filtre et pagination
  private _refreshData() {
    let sortedAndFilteredData = this._allPCCs.filter(pcc => this._matches(pcc, this.filterTerm));

    // 1. Mise à jour du total après filtrage
    this.totalPCCs = sortedAndFilteredData.length;

    // 2. Tri
    if (this.sortColumn && this.sortDirection) {
      sortedAndFilteredData = this._sort(sortedAndFilteredData, this.sortColumn, this.sortDirection);
    }

    // 3. Pagination
    const offset = (this.page - 1) * this.pageSize;
    this.displayPCCs = sortedAndFilteredData.slice(offset, offset + this.pageSize);
  }

  private _matches(pcc: PlanComptable, term: any): boolean {
    if (!term) return true;

    // Filtre sur l'ID (pccId est Entier, term.pccId peut être null ou une chaîne)
    if (term.pccId && pcc.pccId !== Number(term.pccId)) return false;

    // Filtre sur le Libellé
    if (term.pccLibelle && !pcc.pccLibelle.toLowerCase().includes(term.pccLibelle.toLowerCase())) return false;

    // Filtre sur la Classe
    if (term.pccClasse && pcc.pccClasse !== Number(term.pccClasse)) return false;

    // Filtre sur la Catégorie
    if (term.pccCategorie && pcc.pccCategorie !== term.pccCategorie) return false;

    // Filtre sur la Nature
    if (term.pccNature && pcc.pccNature !== term.pccNature) return false;

    // Filtre sur Restriction Agence
    if (term.pccAgenceRestriction !== null && term.pccAgenceRestriction !== undefined) {
      const termBool = term.pccAgenceRestriction === 'true' || term.pccAgenceRestriction === true;
      if (pcc.pccAgenceRestriction !== termBool) return false;
    }

    return true;
  }

  private _sort(data: PlanComptable[], column: SortColumn, direction: string): PlanComptable[] {
    if (!column || direction === '') {
      return data;
    }

    return [...data].sort((a, b) => {
      const res = this._compare(a[column as keyof PlanComptable], b[column as keyof PlanComptable]);
      return direction === 'asc' ? res : -res;
    });
  }

  private _compare(v1: any, v2: any): number {
    if (typeof v1 === 'string' && typeof v2 === 'string') {
      return v1.localeCompare(v2);
    }
    if (v1 instanceof Date && v2 instanceof Date) {
      return v1.getTime() - v2.getTime();
    }
    if (typeof v1 === 'number' && typeof v2 === 'number') {
      return v1 < v2 ? -1 : v1 > v2 ? 1 : 0;
    }
    return 0;
  }


  // --- Gestion des événements du template ---

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.sortColumn = column as SortColumn;
    this.sortDirection = direction;
    this._refreshData();
  }

  handlePageChange(newPage: number) {
    this.page = newPage;
    this._refreshData();
  }

  handlePageSizeChange() {
    this.page = 1; // Retour à la première page
    this._refreshData();
  }

  // --- CRUD (Manipulation de l'array interne) ---

  addPCC(newPCC: PlanComptable): void {
    this._allPCCs.push(newPCC);
    this.totalPCCs = this._allPCCs.length;
    this._refreshData();
  }

  updatePCC(updatedPCC: PlanComptable): void {
    const index = this._allPCCs.findIndex(p => p.pccId === updatedPCC.pccId);
    if (index > -1) {
      this._allPCCs[index] = updatedPCC;
      this._refreshData();
    }
  }

  // --- Modales ---

  openAddPCCModal(size?: any): void {
    const modalRef = this.modalService.open(FormPlanComptableComponent, { size: size ?? 'lg', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        this.addPCC(result);
      }
    });
  }

  openEditPCCModal(pcc: PlanComptable): void {
    const modalRef = this.modalService.open(FormPlanComptableComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.pccData = { ...pcc };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        this.updatePCC(result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormPlanComptableComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;

    modalRef.componentInstance.search.subscribe((filters: any) => {
      this.filterTerm = filters;
      this.page = 1; // Réinitialiser la page
      this._refreshData();
      this.modalService.dismissAll();
    });
  }

  // --- Fonctions utilitaires (badges, mock data) ---

  getNatureBadgeClass(nature: string): string {
    const classes: { [key: string]: string } = {
      'Débit': 'bg-info',
      'Crédit': 'bg-success'
    };
    return classes[nature] || 'bg-secondary';
  }

  getCategorieBadgeClass(categorie: string): string {
    const classes: { [key: string]: string } = {
      'Bilan (Actif)': 'bg-primary',
      'Bilan (Passif)': 'bg-warning',
      'Résultat (Charges)': 'bg-danger',
      'Résultat (Produits)': 'bg-success'
    };
    return classes[categorie] || 'bg-secondary';
  }

  viewPCC(pcc: PlanComptable): void {
    console.log('Voir détails du compte:', pcc);
  }

  exportToExcel(): void {
    console.log('Export Excel PCC en cours...');
  }

  private getMockPCC(): any[] {
    // Jeu de données basé sur P.20 [10, 11] et complété pour la pagination
    return [
      { pccId: 421000, pccLibelle: 'Comptes Clients Crédits', pccClasse: 4, pccCategorie: 'Bilan (Actif)', pccNature: 'Débit', pccDateCreation: new Date('2022-01-01'), pccAgenceRestriction: false },
      { pccId: 511100, pccLibelle: 'Caisse Guichet Siège 01', pccClasse: 5, pccCategorie: 'Bilan (Actif)', pccNature: 'Débit', pccDateCreation: new Date('2022-01-01'), pccAgenceRestriction: true },
      { pccId: 701000, pccLibelle: 'Produits sur Frais de Dossier', pccClasse: 7, pccCategorie: 'Résultat (Produits)', pccNature: 'Crédit', pccDateCreation: new Date('2022-01-01'), pccAgenceRestriction: false },
      { pccId: 654000, pccLibelle: 'Dotation aux Provisions', pccClasse: 6, pccCategorie: 'Résultat (Charges)', pccNature: 'Débit', pccDateCreation: new Date('2023-06-30'), pccAgenceRestriction: false },
      { pccId: 411000, pccLibelle: 'Comptes Clients Épargne', pccClasse: 4, pccCategorie: 'Bilan (Passif)', pccNature: 'Crédit', pccDateCreation: new Date('2022-01-01'), pccAgenceRestriction: false },
      { pccId: 499100, pccLibelle: 'Provisions pour Dépréciation des Créances', pccClasse: 4, pccCategorie: 'Bilan (Actif)', pccNature: 'Crédit', pccDateCreation: new Date('2023-12-31'), pccAgenceRestriction: false },
      { pccId: 511101, pccLibelle: 'Caisse Guichet Agence Thies', pccClasse: 5, pccCategorie: 'Bilan (Actif)', pccNature: 'Débit', pccDateCreation: new Date('2023-05-15'), pccAgenceRestriction: true },
      { pccId: 702000, pccLibelle: 'Intérêts Produits sur Prêts', pccClasse: 7, pccCategorie: 'Résultat (Produits)', pccNature: 'Crédit', pccDateCreation: new Date('2022-01-01'), pccAgenceRestriction: false },
      { pccId: 641000, pccLibelle: 'Charges de Personnel', pccClasse: 6, pccCategorie: 'Résultat (Charges)', pccNature: 'Débit', pccDateCreation: new Date('2022-01-01'), pccAgenceRestriction: false },
      { pccId: 211000, pccLibelle: 'Terrains et Constructions', pccClasse: 2, pccCategorie: 'Bilan (Actif)', pccNature: 'Débit', pccDateCreation: new Date('2021-01-01'), pccAgenceRestriction: false },
      { pccId: 101000, pccLibelle: 'Capital Social', pccClasse: 1, pccCategorie: 'Bilan (Passif)', pccNature: 'Crédit', pccDateCreation: new Date('2021-01-01'), pccAgenceRestriction: false },
      { pccId: 521000, pccLibelle: 'Comptes Banques Partenaires', pccClasse: 5, pccCategorie: 'Bilan (Actif)', pccNature: 'Débit', pccDateCreation: new Date('2021-01-01'), pccAgenceRestriction: false },
    ];
  }
}
