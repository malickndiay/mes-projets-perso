import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';

// Composants et directives réutilisés

import { FormEcritureComptableComponent } from '../form-ecriture-comptable/form-ecriture-comptable.component'
import {
  NgbdSortableHeader,
  SortEvent,
} from '@core/directive/sortable.directive'
import { TableHeaderComponent } from '@component/table/table-header/table-header.component'



type SortColumn = keyof EcritureComptable | '';

export interface EcritureComptable {
  ecrId: string;
  trxId: string | null; // Référence à la transaction d'origine [2]
  docId: string | null; // Référence au document justificatif [2]
  jrnId: number; // Journal comptable [2]
  jrnNom: string; // Nom du Journal (pour affichage)
  ecrDate: Date; // Date comptable [2]
  ecrPccId: number; // Compte GL impacté [3]
  pccLibelle: string; // Libellé du Compte (pour affichage)
  ecrLibelle: string; // Libellé de l'écriture [3]
  ecrMontantDebit: number; // Montant au débit [3]
  ecrMontantCredit: number; // Montant au crédit [3]
  ecrReferencePiece: string | null; // Numéro de la pièce justificative [3]
  ecrStatut: 'Validée' | 'Annulée' | 'En Attente de Validation'; // Statut [3]
  ecrUtilisateurSaisie: number; // Agent ayant saisi [3]
  ecrAgenceId: number; // Agence de rattachement [3]
  ecrAnalytiqueId: number | null; // Centre de coût [3]
  ecrPeriodeVerrouillee: boolean; // Période verrouillée [4]
  ecrDateLettre: Date | null; // Date de lettrage [4]
  ecrCodeLettre: string | null; // Code de lettrage [4]
}

@Component({
  selector: 'app-list-ecriture-comptable',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    DecimalPipe,
    FormsModule,
    NgbDropdownModule,
    NgbPaginationModule,
    TableHeaderComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-ecriture-comptable.component.html',
  styles: ``,
  providers: [DecimalPipe]
})
export class ListEcritureComptableComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  // --- Gestion d'état interne ---
  private _allECRs: EcritureComptable[] = [];
  public displayECRs: EcritureComptable[] = [];
  public totalECRs: number = 0;

  page = 1;
  pageSize = 10;
  sortColumn: SortColumn = '';
  sortDirection = '';
  filterTerm: any = {};

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<EcritureComptable>>;

  ngOnInit(): void {
    this._allECRs = this.getMockECRs();
    this.totalECRs = this._allECRs.length;
    this._refreshData();
  }

  // Logique de tri, filtre et pagination
  private _refreshData() {
    let sortedAndFilteredData = this._allECRs.filter(ecr => this._matches(ecr, this.filterTerm));

    this.totalECRs = sortedAndFilteredData.length;

    if (this.sortColumn && this.sortDirection) {
      sortedAndFilteredData = this._sort(sortedAndFilteredData, this.sortColumn, this.sortDirection);
    }

    const offset = (this.page - 1) * this.pageSize;
    this.displayECRs = sortedAndFilteredData.slice(offset, offset + this.pageSize);
  }

  private _matches(ecr: EcritureComptable, term: any): boolean {
    if (!term) return true;

    // Filtrer par ID Écriture
    if (term.ecrId && !ecr.ecrId.toLowerCase().includes(term.ecrId.toLowerCase())) return false;

    // Filtrer par Journal (ID)
    if (term.jrnId && ecr.jrnId !== Number(term.jrnId)) return false;

    // Filtrer par Compte GL (ID)
    if (term.ecrPccId && ecr.ecrPccId !== Number(term.ecrPccId)) return false;

    // Filtrer par Libellé
    if (term.ecrLibelle && !ecr.ecrLibelle.toLowerCase().includes(term.ecrLibelle.toLowerCase())) return false;

    // Filtrer par Statut
    if (term.ecrStatut && ecr.ecrStatut !== term.ecrStatut) return false;

    return true;
  }

  private _sort(data: EcritureComptable[], column: SortColumn, direction: string): EcritureComptable[] {
    if (!column || direction === '') {
      return data;
    }

    return [...data].sort((a, b) => {
      const res = this._compare(a[column as keyof EcritureComptable], b[column as keyof EcritureComptable], direction);
      return direction === 'asc' ? res : -res;
    });
  }

  private _compare(v1: any, v2: any, direction: string): number {
    if (v1 === null || v1 === undefined) return direction === 'asc' ? -1 : 1;
    if (v2 === null || v2 === undefined) return direction === 'asc' ? 1 : -1;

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
    this.page = 1;
    this._refreshData();
  }

  // --- CRUD (Manipulation de l'array interne) ---

  addECR(newECR: EcritureComptable): void {
    this._allECRs.unshift(newECR); // Ajout au début pour visibilité immédiate
    this.totalECRs = this._allECRs.length;
    this._refreshData();
  }

  updateECR(updatedECR: EcritureComptable): void {
    const index = this._allECRs.findIndex(e => e.ecrId === updatedECR.ecrId);
    if (index > -1) {
      this._allECRs[index] = updatedECR;
      this._refreshData();
    }
  }

  // --- Modales ---

  openAddECRModal(size?: any): void {
    const modalRef = this.modalService.open(FormEcritureComptableComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        this.addECR(result);
      }
    });
  }

  openEditECRModal(ecr: EcritureComptable): void {
    const modalRef = this.modalService.open(FormEcritureComptableComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.ecrData = { ...ecr };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        this.updateECR(result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormEcritureComptableComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;

    modalRef.componentInstance.search.subscribe((filters: any) => {
      this.filterTerm = filters;
      this.page = 1;
      this._refreshData();
      this.modalService.dismissAll();
    });
  }

  // --- Fonctions utilitaires ---

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'Validée': 'bg-success',
      'Annulée': 'bg-danger',
      'En Attente de Validation': 'bg-warning'
    };
    return classes[statut] || 'bg-secondary';
  }

  exportToExcel(): void {
    console.log('Export Excel Écritures Comptables en cours...');
  }

  // --- Données Mockées (Basées sur 6.01 Jeu de Données) ---
  private getMockECRs(): any[] {
    return [
      // EC001: Débit Caisse [4]
      {
        ecrId: 'EC001', trxId: 'T001', docId: 'R001', jrnId: 1, jrnNom: 'Caisse',
        ecrDate: new Date('2024-06-26'), ecrPccId: 511100, pccLibelle: 'Caisse Guichet',
        ecrLibelle: 'Dépôt client T001 (ligne 1)', ecrMontantDebit: 50000, ecrMontantCredit: 0,
        ecrReferencePiece: 'REC001', ecrStatut: 'Validée', ecrUtilisateurSaisie: 201, ecrAgenceId: 1,
        ecrAnalytiqueId: null, ecrPeriodeVerrouillee: false, ecrDateLettre: null, ecrCodeLettre: null
      },
      // EC002: Crédit Épargne [4]
      {
        ecrId: 'EC002', trxId: 'T001', docId: 'R001', jrnId: 1, jrnNom: 'Caisse',
        ecrDate: new Date('2024-06-26'), ecrPccId: 411000, pccLibelle: 'Comptes Clients Épargne',
        ecrLibelle: 'Dépôt client T001 (ligne 2)', ecrMontantDebit: 0, ecrMontantCredit: 50000,
        ecrReferencePiece: 'REC001', ecrStatut: 'Validée', ecrUtilisateurSaisie: 201, ecrAgenceId: 1,
        ecrAnalytiqueId: null, ecrPeriodeVerrouillee: false, ecrDateLettre: null, ecrCodeLettre: null
      },
      // EC003: Débit Dotation Provisions (OD) [5]
      {
        ecrId: 'EC003', trxId: null, docId: 'PV0624', jrnId: 5, jrnNom: 'OD (Opérations Diverses)',
        ecrDate: new Date('2024-06-30'), ecrPccId: 654000, pccLibelle: 'Dotation Provisions',
        ecrLibelle: 'Provisionnement mensuel Juin 2024', ecrMontantDebit: 320000, ecrMontantCredit: 0,
        ecrReferencePiece: 'OD001', ecrStatut: 'Validée', ecrUtilisateurSaisie: 105, ecrAgenceId: 1,
        ecrAnalytiqueId: 10, ecrPeriodeVerrouillee: false, ecrDateLettre: null, ecrCodeLettre: null
      },
      // EC004: Crédit Provisions (OD) [5]
      {
        ecrId: 'EC004', trxId: null, docId: 'PV0624', jrnId: 5, jrnNom: 'OD (Opérations Diverses)',
        ecrDate: new Date('2024-06-30'), ecrPccId: 499100, pccLibelle: 'Provisions pour Créances',
        ecrLibelle: 'Contrepartie Provisionnement Juin 2024', ecrMontantDebit: 0, ecrMontantCredit: 320000,
        ecrReferencePiece: 'OD001', ecrStatut: 'Validée', ecrUtilisateurSaisie: 105, ecrAgenceId: 1,
        ecrAnalytiqueId: 10, ecrPeriodeVerrouillee: false, ecrDateLettre: null, ecrCodeLettre: null
      },
      // Ligne d'écriture supplémentaire pour Decaissement Prêt
      {
        ecrId: 'EC005', trxId: 'T002', docId: 'PRT001', jrnId: 1, jrnNom: 'Caisse',
        ecrDate: new Date('2024-06-25'), ecrPccId: 421000, pccLibelle: 'Comptes Clients Crédits',
        ecrLibelle: 'Décaissement Prêt L003 - Client CLI003', ecrMontantDebit: 49500, ecrMontantCredit: 0,
        ecrReferencePiece: 'DEC002', ecrStatut: 'Validée', ecrUtilisateurSaisie: 201, ecrAgenceId: 2,
        ecrAnalytiqueId: 20, ecrPeriodeVerrouillee: false, ecrDateLettre: null, ecrCodeLettre: null
      },
      // Ligne d'écriture supplémentaire pour Amortissement
      {
        ecrId: 'EC006', trxId: null, docId: 'AM0624', jrnId: 5, jrnNom: 'OD (Opérations Diverses)',
        ecrDate: new Date('2024-06-30'), ecrPccId: 641000, pccLibelle: 'Charges de Personnel',
        ecrLibelle: 'Amortissement Serveur Principal (Mois)', ecrMontantDebit: 83333.33, ecrMontantCredit: 0,
        ecrReferencePiece: 'OD002', ecrStatut: 'Validée', ecrUtilisateurSaisie: 105, ecrAgenceId: 1,
        ecrAnalytiqueId: 30, ecrPeriodeVerrouillee: true, ecrDateLettre: null, ecrCodeLettre: null
      },
    ];
  }
}
