import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormAmortissementComponent } from '../form-amortissement/form-amortissement.component';

export interface Amortissement {
  id: string; // AMH_ID [1]
  immobilisationId: string; // IMM_ID [1]
  immobilisationNom: string; // Nom de l'immobilisation (pour affichage)
  dateComptable: Date; // AMH_DATE_COMPTABLE [1]
  montantDotation: number; // AMH_MONTANT_DOTATION [1]
  type: 'Linéaire' | 'Dégressif' | 'Exceptionnel'; // AMH_TYPE [2]
  pccDotation: number; // AMH_PCC_DOTATION (Compte Charge Classe 6) [2]
  pccAmort: number; // AMH_PCC_AMORT (Compte Amortissement Classe 29) [2]
  ecritureComptaId: string; // ECR_COMPTA_ID [2]
}

@Component({
  selector: 'app-list-amortissement',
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
  templateUrl: './list-amortissement.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListAmortissementComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  amortissements$: Observable<Amortissement[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<Amortissement>>;

  constructor(public tableService: TableService<Amortissement>) {
    this.amortissements$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockAmortissements(), 20);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof Amortissement;
    this.tableService.sortDirection = direction;
  }

  getDotationTypeClass(type: string): string {
    const classes: { [key: string]: string } = {
      'Linéaire': 'bg-primary',
      'Dégressif': 'bg-info',
      'Exceptionnel': 'bg-warning'
    };
    return classes[type] || 'bg-secondary';
  }

  openAddAmortModal(size?: any): void {
    const modalRef = this.modalService.open(FormAmortissementComponent, { size: size ?? 'lg', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle dotation enregistrée', result);
      }
    });
  }

  openEditAmortModal(amortissement: Amortissement): void {
    const modalRef = this.modalService.open(FormAmortissementComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.amortData = { ...amortissement };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Dotation mise à jour', result);
      }
    });
  }

  viewAmortissement(amortissement: Amortissement): void {
    console.log('Voir détails de la dotation:', amortissement);
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }

  private getMockAmortissements(): Amortissement[] {
    // Basé sur le jeu de données 6.03 [2, 3] et 6.02 [1, 4]
    return [
      {
        id: 'AM001',
        immobilisationId: 'IM001',
        immobilisationNom: 'Serveur Principal', // IM001 [4]
        dateComptable: new Date('2024-06-30'),
        montantDotation: 83333.33,
        type: 'Linéaire',
        pccDotation: 681100, // Compte GL Charge Amortissement
        pccAmort: 291100, // Compte GL Amortissement Serveur
        ecritureComptaId: 'EC005', // EC005 [3]
      },
      {
        id: 'AM002',
        immobilisationId: 'IM002',
        immobilisationNom: 'Mobilier Bureau A1', // IM002 [4]
        dateComptable: new Date('2024-06-30'),
        montantDotation: 4166.67,
        type: 'Linéaire',
        pccDotation: 681200,
        pccAmort: 291200,
        ecritureComptaId: 'EC006', // EC006 [3]
      },
      {
        id: 'AM003',
        immobilisationId: 'IM001',
        immobilisationNom: 'Serveur Principal',
        dateComptable: new Date('2024-03-31'),
        montantDotation: 83333.33,
        type: 'Linéaire',
        pccDotation: 681100,
        pccAmort: 291100,
        ecritureComptaId: 'EC003',
      },
      {
        id: 'AM004',
        immobilisationId: 'IM003',
        immobilisationNom: 'Véhicule 4x4', // IM003 [1]
        dateComptable: new Date('2024-01-01'),
        montantDotation: 500000,
        type: 'Dégressif',
        pccDotation: 681300,
        pccAmort: 291300,
        ecritureComptaId: 'EC001',
      }
    ];
  }
}
