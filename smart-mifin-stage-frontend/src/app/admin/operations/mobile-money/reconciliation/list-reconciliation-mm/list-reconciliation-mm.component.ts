import {
  Component,
  ViewChildren,
  type QueryList,
  type OnInit,
  inject,
} from '@angular/core'
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'
import { Observable } from 'rxjs'
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component'
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component'
import {
  NgbdSortableHeader,
  type SortEvent,
} from '@/app/core/directive/sortable.directive'
import { TableService } from '@/app/core/service/table.service'
import { FormReconciliationMmComponent } from '../form-reconciliation-mm/form-reconciliation-mm.component'

@Component({
  selector: 'app-list-reconciliation-mm',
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
  templateUrl: './list-reconciliation-mm.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListReconciliationMmComponent implements OnInit {
  openAddModal(arg0: string) {
    throw new Error('Method not implemented.')
  }
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockReconciliations(), 20)
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = ''
      }
    })
    this.tableService.sortColumn = column as keyof any
    this.tableService.sortDirection = direction
  }

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      Réconcilié: 'bg-success',
      'Écart en attente': 'bg-warning',
      Échec: 'bg-danger',
    }
    return classes[statut] || 'bg-secondary'
  }

  getEcartClass(ecart: number): string {
    if (Math.abs(ecart) > 0) return 'text-danger fw-semibold'
    return 'text-success'
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormReconciliationMmComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.isSearch = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Recherche effectuée', result)
      }
    })
  }

  viewModel(reconciliation: any): void {
    const modalRef = this.modalService.open(FormReconciliationMmComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...reconciliation }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Rapprochement mis à jour/validé', result)
      }
    })
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockReconciliations(): any[] {
    return [
      {
        id: 'RM01',
        pcoId: 1,
        nomCompteFloat: 'Float Airtel Money',
        dateRapprochement: new Date('2024-06-25'),
        nbTrxSysteme: 1500,
        nbTrxOperateur: 1502,
        montantCashinSysteme: 15000000,
        montantCashinOperateur: 15005000,
        ecartFinal: 5000,
        statut: 'Écart en attente',
        dateValidation: undefined,
        fichierOperateurRef: 'AIRTEL_2506.CSV',
      },
      {
        id: 'RM02',
        pcoId: 2,
        nomCompteFloat: 'Float Orange Money',
        dateRapprochement: new Date('2024-06-25'),
        nbTrxSysteme: 800,
        nbTrxOperateur: 800,
        montantCashinSysteme: 8000000,
        montantCashinOperateur: 8000000,
        ecartFinal: 0,
        statut: 'Réconcilié',
        dateValidation: new Date('2024-06-26T09:00:00'),
        fichierOperateurRef: 'ORANGE_2506.LOG',
      },
    ]
  }
}
