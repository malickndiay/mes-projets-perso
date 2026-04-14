import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormDeclarationTaxeComponent } from '../form-declaration-taxe/form-declaration-taxe.component';

export interface DeclarationTaxe {
  id: string; // DTX_ID
  taxTypeId: number; // TAX_TYPE_ID (FK vers P.23. TAXES_FISCALITE)
  taxNom: string;
  periode: Date; // DTX_PERIODE
  dateDepot?: Date; // DTX_DATE_DEPOT
  montantDu: number; // DTX_MONTANT_DU
  montantPaye: number; // DTX_MONTANT_PAYÉ
  statut: 'Déclarée' | 'Payée' | 'En Litige' | 'En Retard'; // DTX_STATUT
  pccComptable: number; // DTX_PCC_COMPTABLE (Compte GL de règlement)
}

@Component({
  selector: 'app-list-declaration-taxe',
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
  templateUrl: './list-declaration-taxe.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListDeclarationTaxeComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  declarations$: Observable<DeclarationTaxe[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<DeclarationTaxe>>;

  constructor(public tableService: TableService<DeclarationTaxe>) {
    this.declarations$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockDeclarations(), 20);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof DeclarationTaxe;
    this.tableService.sortDirection = direction;
  }

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'Payée': 'bg-success',
      'Déclarée': 'bg-info',
      'En Litige': 'bg-warning',
      'En Retard': 'bg-danger'
    };
    return classes[statut] || 'bg-secondary';
  }

  getEcart(du: number, paye: number): number {
    return du - paye;
  }

  openAddDtxModal(size?: any): void {
    const modalRef = this.modalService.open(FormDeclarationTaxeComponent, { size: size ?? 'lg', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle déclaration ajoutée', result);
      }
    });
  }

  openEditDtxModal(dtx: DeclarationTaxe): void {
    const modalRef = this.modalService.open(FormDeclarationTaxeComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.dtxData = { ...dtx };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Déclaration mise à jour', result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormDeclarationTaxeComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.componentInstance.search.subscribe((filters: any) => {
      console.log('Filtres de recherche appliqués:', filters);
      //this.tableService.filterItems(filters); // Simuler l'application des filtres
      modalRef.close();
    });
  }

  viewDeclaration(dtx: DeclarationTaxe): void {
    console.log('Voir détails de la déclaration:', dtx);
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }

  private getMockDeclarations(): any[] {
    // Basé sur le jeu de données 6.06 [2, 3]
    return [
      {
        id: 'DX001',
        taxTypeId: 1,
        taxNom: 'TVA Mensuelle',
        periode: new Date('2024-05-31'),
        dateDepot: new Date('2024-06-15'),
        montantDu: 150000,
        montantPaye: 150000,
        statut: 'Payée',
        pccComptable: 445000 // Compte État, Taxes à payer
      },
      {
        id: 'DX002',
        taxTypeId: 2,
        taxNom: 'IS (Acompte)',
        periode: new Date('2023-12-31'),
        dateDepot: new Date('2024-04-10'),
        montantDu: 2500000,
        montantPaye: 2500000,
        statut: 'Payée',
        pccComptable: 445000
      },
      {
        id: 'DX003',
        taxTypeId: 1,
        taxNom: 'TVA Mensuelle',
        periode: new Date('2024-06-30'),
        dateDepot: undefined,
        montantDu: 180000,
        montantPaye: 0,
        statut: 'En Retard',
        pccComptable: 445000
      },
      {
        id: 'DX004',
        taxTypeId: 3,
        taxNom: 'Retenue IR',
        periode: new Date('2024-06-30'),
        dateDepot: new Date('2024-07-05'),
        montantDu: 450000,
        montantPaye: 400000,
        statut: 'En Litige',
        pccComptable: 445000
      }
    ];
  }
}
