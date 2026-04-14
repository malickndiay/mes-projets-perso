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
import { FormTourneePlanificationComponent } from '../form-tournee-planification/form-tournee-planification.component'

@Component({
  selector: 'app-list-tournee-planification',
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
  templateUrl: './list-tournee-planification.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListTourneePlanificationComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockTournees(), 20)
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
      Planifiée: 'bg-primary',
      'En Cours': 'bg-warning',
      Terminée: 'bg-success',
      Annulée: 'bg-danger',
    }
    return classes[statut] || 'bg-secondary'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(FormTourneePlanificationComponent, {
      size: size ?? 'lg',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle tournée planifiée', result)
      }
    })
  }

  openEditModal(tournee: any): void {
    const modalRef = this.modalService.open(FormTourneePlanificationComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...tournee }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Tournée mise à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormTourneePlanificationComponent, {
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

  private getMockTournees(): any[] {
    return [
      {
        id: 'T001',
        atrId: 'RAG001',
        nomAgent: 'SARR Amadou',
        touDatePrévue: new Date('2024-06-27'),
        touStatut: 'En Cours',
        touObjectifPrincipal: 'Recouvrement Clients PME',
        touDescriptionItinéraire:
          'Zone Industrielle Est, Visite 5 clients PME.',
        touGeolocalisationDépart: '14.796, -16.924 (Agence Thiès Sud)',
        touMontantDotation: 50000,
        touDateRemontéeFonds: new Date('2024-06-27T17:00:00'),
      },
      {
        id: 'T002',
        atrId: 'RAG002',
        nomAgent: 'Alioune Collecteur',
        touDatePrévue: new Date('2024-06-28'),
        touStatut: 'Planifiée',
        touObjectifPrincipal: 'Collecte Épargne Quotidienne',
        touDescriptionItinéraire:
          'Marché central de Dakar, 20 points de collecte.',
        touGeolocalisationDépart: '14.693, -17.448 (Siège Central Dakar)',
        touMontantDotation: 20000,
        touDateRemontéeFonds: new Date('2024-06-28T16:00:00'),
      },
      {
        id: 'T003',
        atrId: 'RAG003',
        nomAgent: 'ZAMBO Fatou',
        touDatePrévue: new Date('2024-06-25'),
        touStatut: 'Terminée',
        touObjectifPrincipal: 'Évaluation de zone (Nouvelle implantation)',
        touDescriptionItinéraire:
          'Zone rurale Est Ziguinchor, rapport à soumettre',
        touGeolocalisationDépart: '12.585, -16.275 (Agence Ziguinchor)',
        touMontantDotation: 0,
        touDateRemontéeFonds: new Date('2024-06-25T14:30:00'),
      },
    ]
  }
}
