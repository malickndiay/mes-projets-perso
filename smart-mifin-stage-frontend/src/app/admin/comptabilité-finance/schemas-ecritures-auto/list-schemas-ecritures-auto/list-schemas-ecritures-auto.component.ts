import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';

// Composants et directives réutilisés

import { FormSchemasEcrituresAutoComponent } from '../form-schemas-ecritures-auto/form-schemas-ecritures-auto.component'
import {
  NgbdSortableHeader,
  SortEvent,
} from '@core/directive/sortable.directive'
import { TableHeaderComponent } from '@component/table/table-header/table-header.component'



type SortColumn = keyof SchemaEcritureAuto | '';

export interface SchemaEcritureAuto {
  seaId: number;
  trxTypeId: number;
  trxTypeNom: string;
  seaLibelle: string;
  seaPccDebit: number;
  pccDebitLibelle: string;
  seaPccCredit: number;
  pccCreditLibelle: string;
  seaFormuleCalcul: string;
}

@Component({
  selector: 'app-list-schemas-ecritures-auto',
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
  templateUrl: './list-schemas-ecritures-auto.component.html',
  styles: ``,
  providers: [DecimalPipe]
})
export class ListSchemasEcrituresAutoComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  // --- Gestion d'état interne ---
  private _allSEAs: SchemaEcritureAuto[] = [];
  public displaySEAs: SchemaEcritureAuto[] = [];
  public totalSEAs: number = 0;

  // État de pagination et tri
  page = 1;
  pageSize = 10;
  sortColumn: SortColumn = '';
  sortDirection = '';
  filterTerm: any = {};

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<SchemaEcritureAuto>>;

  ngOnInit(): void {
    this._allSEAs = this.getMockSEAs();
    this.totalSEAs = this._allSEAs.length;
    this._refreshData();
  }

  // Logique de tri, filtre et pagination (Internalisation du TableService)
  private _refreshData() {
    let sortedAndFilteredData = this._allSEAs.filter(sea => this._matches(sea, this.filterTerm));

    this.totalSEAs = sortedAndFilteredData.length;

    if (this.sortColumn && this.sortDirection) {
      sortedAndFilteredData = this._sort(sortedAndFilteredData, this.sortColumn, this.sortDirection);
    }

    const offset = (this.page - 1) * this.pageSize;
    this.displaySEAs = sortedAndFilteredData.slice(offset, offset + this.pageSize);
  }

  private _matches(sea: SchemaEcritureAuto, term: any): boolean {
    if (!term) return true;

    // Filtration par ID
    if (term.seaId && sea.seaId !== Number(term.seaId)) return false;

    // Filtration par Type de Transaction (ID)
    if (term.trxTypeId && sea.trxTypeId !== Number(term.trxTypeId)) return false;

    // Filtration par Libellé
    if (term.seaLibelle && !sea.seaLibelle.toLowerCase().includes(term.seaLibelle.toLowerCase())) return false;

    // Filtration par Comptes GL
    if (term.seaPccDebit && sea.seaPccDebit !== Number(term.seaPccDebit)) return false;
    if (term.seaPccCredit && sea.seaPccCredit !== Number(term.seaPccCredit)) return false;

    return true;
  }

  private _sort(data: SchemaEcritureAuto[], column: SortColumn, direction: string): SchemaEcritureAuto[] {
    if (!column || direction === '') {
      return data;
    }

    return [...data].sort((a, b) => {
      // Pour des colonnes avec des nombres ou chaînes simples
      const res = this._compare(a[column as keyof SchemaEcritureAuto], b[column as keyof SchemaEcritureAuto]);
      return direction === 'asc' ? res : -res;
    });
  }

  private _compare(v1: any, v2: any): number {
    if (typeof v1 === 'string' && typeof v2 === 'string') {
      return v1.localeCompare(v2);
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

  addSEA(newSEA: SchemaEcritureAuto): void {
    this._allSEAs.push(newSEA);
    this.totalSEAs = this._allSEAs.length;
    this._refreshData();
  }

  updateSEA(updatedSEA: SchemaEcritureAuto): void {
    const index = this._allSEAs.findIndex(s => s.seaId === updatedSEA.seaId);
    if (index > -1) {
      this._allSEAs[index] = updatedSEA;
      this._refreshData();
    }
  }

  // --- Modales ---

  openAddSEAModal(size?: any): void {
    const modalRef = this.modalService.open(FormSchemasEcrituresAutoComponent, { size: size ?? 'lg', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        this.addSEA(result);
      }
    });
  }

  openEditSEAModal(sea: SchemaEcritureAuto): void {
    const modalRef = this.modalService.open(FormSchemasEcrituresAutoComponent, { size: 'lg', backdrop: 'static' });
    // Nous passons un objet brut sans les champs calculés (libellés) pour le formulaire
    const rawData = {
      seaId: sea.seaId,
      trxTypeId: sea.trxTypeId,
      seaLibelle: sea.seaLibelle,
      seaPccDebit: sea.seaPccDebit,
      seaPccCredit: sea.seaPccCredit,
      seaFormuleCalcul: sea.seaFormuleCalcul,
    };
    modalRef.componentInstance.seaData = { ...rawData };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        this.updateSEA(result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormSchemasEcrituresAutoComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;

    modalRef.componentInstance.search.subscribe((filters: any) => {
      this.filterTerm = filters;
      this.page = 1;
      this._refreshData();
      this.modalService.dismissAll();
    });
  }

  // --- Données Mockées (Basées sur P.22 et P.13/P.20) ---
  private getMockSEAs(): any[] {
    return [
      {
        seaId: 1,
        trxTypeId: 202,
        trxTypeNom: 'Décaissement Prêt',
        seaLibelle: 'Décaissement Prêt par Caisse',
        seaPccDebit: 421000,
        pccDebitLibelle: 'Comptes Clients Crédits',
        seaPccCredit: 511100,
        pccCreditLibelle: 'Caisse Guichet',
        seaFormuleCalcul: 'MONTANT_BRUT'
      },
      {
        seaId: 2,
        trxTypeId: 101,
        trxTypeNom: 'Dépôt sur Compte Épargne',
        seaLibelle: 'Dépôt Espèces Épargne',
        seaPccDebit: 511100,
        pccDebitLibelle: 'Caisse Guichet',
        seaPccCredit: 411000,
        pccCreditLibelle: 'Comptes Clients Épargne',
        seaFormuleCalcul: 'MONTANT_NET'
      },
      {
        seaId: 3,
        trxTypeId: 201,
        trxTypeNom: 'Remboursement Prêt',
        seaLibelle: 'Remb. Intérêt/Commission',
        seaPccDebit: 511100,
        pccDebitLibelle: 'Caisse Guichet',
        seaPccCredit: 701000,
        pccCreditLibelle: 'Produits sur Frais de Dossier',
        seaFormuleCalcul: 'FRAIS_SEULS'
      },
      {
        seaId: 4,
        trxTypeId: 201,
        trxTypeNom: 'Remboursement Prêt',
        seaLibelle: 'Remb. Principal (Amortissement)',
        seaPccDebit: 511100,
        pccDebitLibelle: 'Caisse Guichet',
        seaPccCredit: 421000,
        pccCreditLibelle: 'Comptes Clients Crédits',
        seaFormuleCalcul: 'MONTANT_BRUT' // Simplifié
      },
      {
        seaId: 5,
        trxTypeId: 102,
        trxTypeNom: 'Retrait sur Compte Épargne',
        seaLibelle: 'Retrait Épargne en Caisse',
        seaPccDebit: 411000,
        pccDebitLibelle: 'Comptes Clients Épargne',
        seaPccCredit: 511100,
        pccCreditLibelle: 'Caisse Guichet',
        seaFormuleCalcul: 'MONTANT_BRUT'
      },
    ];
  }
}
