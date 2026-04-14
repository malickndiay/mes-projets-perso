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
import { FormGestionFlottantMmComponent } from '@/app/admin/operations/mobile-money/form-gestion-flottant-mm/form-gestion-flottant-mm.component'

@Component({
  selector: 'app-list-gestion-flottant-mm',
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
  templateUrl: './list-gestion-flottant-mm.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListGestionFlottantMmComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockFlottants(), 20)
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

  getAlerteBadgeClass(alerte: string): string {
    const classes: { [key: string]: string } = {
      Normal: 'bg-success',
      'Alerte Seuil Bas': 'bg-danger',
      'Alerte Seuil Haut': 'bg-warning',
    }
    return classes[alerte] || 'bg-secondary'
  }

  getEcartClass(ecart: number): string {
    if (Math.abs(ecart) > 0) return 'text-danger fw-semibold'
    return 'text-success'
  }

  openAddModal(size?: any): void {
    // Le flottant est généralement mis à jour par le système, pas créé manuellement par ce formulaire, mais nous conservons la structure pour la gestion des seuils.
    const modalRef = this.modalService.open(FormGestionFlottantMmComponent, {
      size: size ?? 'lg',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau solde flottant enregistré/mis à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormGestionFlottantMmComponent, {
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

  viewModel(flottant: any): void {
    const modalRef = this.modalService.open(FormGestionFlottantMmComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...flottant }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Détails du flottant mis à jour/consultés', result)
      }
    })
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockFlottants(): any[] {
    return [
      {
        id: 'F001',
        pcoId: 1,
        nomCompteFloat: 'Float Airtel Money',
        fltDateHeure: new Date('2024-06-26T15:00:00'),
        fltSoldeMmOperateur: 5500000,
        fltSoldeSysteme: 5495000,
        fltEcart: 5000,
        fltStatutAlerte: 'Normal',
        fltMouvementReappro: 0,
      },
      {
        id: 'F002',
        pcoId: 2,
        nomCompteFloat: 'Float Orange Money',
        fltDateHeure: new Date('2024-06-26T15:00:00'),
        fltSoldeMmOperateur: 100000,
        fltSoldeSysteme: 100000,
        fltEcart: 0,
        fltStatutAlerte: 'Alerte Seuil Bas',
        fltMouvementReappro: 500000,
      },
      {
        id: 'F003',
        pcoId: 1,
        nomCompteFloat: 'Float Airtel Money',
        fltDateHeure: new Date('2024-06-26T09:00:00'),
        fltSoldeMmOperateur: 5000000,
        fltSoldeSysteme: 5000000,
        fltEcart: 0,
        fltStatutAlerte: 'Normal',
        fltMouvementReappro: 0,
      },
    ]
  }
}
