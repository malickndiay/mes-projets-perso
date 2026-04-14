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
import { FormMouvementCaisseJourneeComponent } from '../form-mouvement-caisse-journee/form-mouvement-caisse-journee.component'

@Component({
  selector: 'app-list-mouvement-caisse-journee',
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
  templateUrl: './list-mouvement-caisse-journee.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListMouvementCaisseJourneeComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockMouvementsCaisse(), 20)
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

  getTypeBadgeClass(type: string): string {
    const classes: { [key: string]: string } = {
      Approvisionnement: 'bg-success',
      Délestage: 'bg-danger',
    }
    return classes[type] || 'bg-secondary'
  }

  openAddModal(type: 'Approvisionnement' | 'Délestage', size?: any): void {
    const modalRef = this.modalService.open(
      FormMouvementCaisseJourneeComponent,
      { size: size ?? 'lg', backdrop: 'static' }
    )
    modalRef.componentInstance.isEditMode = false
    modalRef.componentInstance.defaultType = type
    modalRef.result.then((result) => {
      if (result) {
        console.log(`Nouveau mouvement de caisse (${type}) enregistré`, result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(
      FormMouvementCaisseJourneeComponent,
      { size: 'lg', backdrop: 'static' }
    )
    modalRef.componentInstance.isSearch = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Recherche effectuée', result)
      }
    })
  }

  viewModel(mouvement: any): void {
    const modalRef = this.modalService.open(
      FormMouvementCaisseJourneeComponent,
      { size: 'lg', backdrop: 'static' }
    )
    modalRef.componentInstance.modelData = { ...mouvement }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Détails du mouvement consultés/validés', result)
      }
    })
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockMouvementsCaisse(): any[] {
    return [
      {
        id: 'MJ001',
        caiId: 1,
        nomCaisse: 'Caisse Principale 1',
        mcjDateHeure: new Date('2024-06-26T08:30:00'),
        mcjType: 'Approvisionnement',
        mcjMontant: 500000,
        mcjDestinationSource: 'Coffre-fort',
        mcjUtilisateurResponsable: 503,
        nomUtilisateurResponsable: 'Agent MBENGUE',
        ecrComptaId: 'EC004',
      },
      {
        id: 'MJ002',
        caiId: 1,
        nomCaisse: 'Caisse Principale 1',
        mcjDateHeure: new Date('2024-06-26T14:00:00'),
        mcjType: 'Délestage',
        mcjMontant: 800000,
        mcjDestinationSource: 'Compte Banque X (BNQ001)',
        mcjUtilisateurResponsable: 501,
        nomUtilisateurResponsable: 'Agent SOW',
        ecrComptaId: 'EC005',
      },
      {
        id: 'MJ003',
        caiId: 2,
        nomCaisse: 'Guichet Mobile X',
        mcjDateHeure: new Date('2024-06-26T09:00:00'),
        mcjType: 'Approvisionnement',
        mcjMontant: 200000,
        mcjDestinationSource: 'Coffre-fort Agence Rurale Nord',
        mcjUtilisateurResponsable: 501,
        nomUtilisateurResponsable: 'Agent SOW',
        ecrComptaId: 'EC006',
      },
    ]
  }
}
