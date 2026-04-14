import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormBudgetComponent } from '../form-budget/form-budget.component';

// Basé sur 6.04. BUDGET_ANNUEL
export interface Budget {
  id: string; // BUD_ID
  exeId: number; // EXE_ID (Année comptable)
  pccId: number; // PCC_ID (Compte GL budgétisé)
  pccNom: string;
  ccId: number; // CC_ID (Centre de coût concerné)
  ccNom: string;
  montantTotal: number; // BUD_MONTANT_TOTAL
  montantRealise: number; // BUD_MONTANT_REALISE
  type: 'Annuel' | 'Trimestriel' | 'Mensuel'; // BUD_TYPE
  dateValidation: Date; // BUD_DATE_VALIDATION
}

@Component({
  selector: 'app-list-budget',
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
  templateUrl: './list-budget.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListBudgetComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  budgets$: Observable<Budget[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<Budget>>;

  constructor(public tableService: TableService<Budget>) {
    this.budgets$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockBudgets(), 20);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof Budget;
    this.tableService.sortDirection = direction;
  }

  openAddBudgetModal(size?: any): void {
    const modalRef = this.modalService.open(FormBudgetComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau budget ajouté', result);
      }
    });
  }

  openEditBudgetModal(budget: Budget): void {
    const modalRef = this.modalService.open(FormBudgetComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.budgetData = { ...budget };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Budget mis à jour', result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormBudgetComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.componentInstance.search.subscribe((filters: any) => {
      console.log('Filtres de recherche appliqués:', filters);
      //this.tableService.filterItems(filters); // Simuler l'application des filtres
      modalRef.close();
    });
  }

  viewBudget(budget: Budget): void {
    console.log('Voir détails du budget:', budget);
  }

  getEcart(total: number, realise: number): number {
    return total - realise;
  }

  getEcartClass(total: number, realise: number): string {
    const ecart = total - realise;
    const pourcentage = ecart / total;
    if (total === 0) return 'text-secondary';
    // Si Produit (Classe 7 - Montant Total > Montant Réalisé = MAUVAIS écart négatif)
    // Si Charge (Classe 6 - Montant Total > Montant Réalisé = BON écart positif)

    // Ici, on fait simple: on regarde l'écart par rapport au total prévu
    if (pourcentage > 0.10) { // Réalisation 10% sous l'objectif (si produit) ou économie (si charge)
      return 'text-danger';
    }
    if (pourcentage < -0.10) { // Dépassement 10% (si charge) ou sur-réalisation (si produit)
      return 'text-success';
    }
    return 'text-warning'; // Dans la tolérance
  }


  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }

  private getMockBudgets(): any[] {
    // Basé sur le jeu de données 6.04 [2, 3]
    return [
      {
        id: 'B001',
        exeId: 2024,
        ccId: 10,
        ccNom: 'Agence Siège',
        pccId: 621000,
        pccNom: 'Charges de Personnel',
        montantTotal: 50000000,
        montantRealise: 25000000, // Réalisé à 50%
        type: 'Annuel',
        dateValidation: new Date('2023-12-01')
      },
      {
        id: 'B002',
        exeId: 2024,
        ccId: 20,
        ccNom: 'Produit Crédit Agricole',
        pccId: 701000,
        pccNom: 'Produits sur Frais',
        montantTotal: 5000000,
        montantRealise: 1200000, // Réalisé à 24%
        type: 'Annuel',
        dateValidation: new Date('2023-12-01')
      },
      {
        id: 'B003',
        exeId: 2024,
        ccId: 30,
        ccNom: 'Agence Thiès',
        pccId: 611000,
        pccNom: 'Achats Fournitures',
        montantTotal: 800000,
        montantRealise: 950000, // Dépassement
        type: 'Trimestriel',
        dateValidation: new Date('2024-03-01')
      },
      {
        id: 'B004',
        exeId: 2025,
        ccId: 10,
        ccNom: 'Agence Siège',
        pccId: 621000,
        pccNom: 'Charges de Personnel',
        montantTotal: 55000000,
        montantRealise: 0,
        type: 'Annuel',
        dateValidation: new Date('2024-11-20')
      }
    ];
  }
}
