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
import { FormCoffreAgenceComponent } from '../form-coffre-agence/form-coffre-agence.component'

@Component({
  selector: 'app-list-coffre-agence',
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
  templateUrl: './list-coffre-agence.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListCoffreAgenceComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockCoffres(), 20)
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

  getSoldePercent(solde: number, max: number): number {
    if (max === 0) return 0
    return (solde / max) * 100
  }

  getSoldeDangerClass(solde: number, max: number): string {
    const percent = this.getSoldePercent(solde, max)
    if (percent >= 90) return 'text-danger fw-bold'
    if (percent >= 70) return 'text-warning'
    return 'text-success'
  }

  getVerrouillageBadgeClass(verrouille: boolean): string {
    return verrouille ? 'bg-success' : 'bg-danger'
  }

  openAddModal(size?: any): void {
    // Habituellement, un seul coffre par agence, donc l'ajout manuel n'est pas typique
    console.log(
      'Les coffres sont liés aux agences (12.01). Utiliser la modification pour les paramètres.'
    )
  }

  openEditModal(coffre: any): void {
    const modalRef = this.modalService.open(FormCoffreAgenceComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...coffre }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Coffre mis à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormCoffreAgenceComponent, {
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

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockCoffres(): any[] {
    return [
      {
        id: 1,
        ageId: 1,
        nomAgence: 'Siège Central Dakar',
        cofCapaciteMax: 100000000,
        cofSoldeActuel: 25000000,
        cofDateDernierInventaire: new Date('2024-06-26T17:00:00'),
        cofCompteComptable: 511000,
        cofDoubleCleId: 'AG002, AG003',
        cofStatutVerrouillage: true,
      },
      {
        id: 2,
        ageId: 2,
        nomAgence: 'Agence Thiès Sud',
        cofCapaciteMax: 10000000,
        cofSoldeActuel: 500000,
        cofDateDernierInventaire: new Date('2024-06-26T09:00:00'),
        cofCompteComptable: 511000,
        cofDoubleCleId: 'AG005, AG001',
        cofStatutVerrouillage: true,
      },
    ]
  }
}
