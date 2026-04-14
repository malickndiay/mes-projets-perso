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
import { FormPointServiceComponent } from '../form-point-service/form-point-service.component'

@Component({
  selector: 'app-list-point-service',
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
  templateUrl: './list-point-service.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListPointServiceComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockPointsService(), 20)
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

  getStatutBadgeClass(actif: boolean): string {
    return actif ? 'bg-success' : 'bg-danger'
  }

  getGuichetCaisseClass(guichet: boolean): string {
    return guichet ? 'bg-primary' : 'bg-info'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(FormPointServiceComponent, {
      size: size ?? 'lg',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau point de service ajouté', result)
      }
    })
  }

  openEditModal(point: any): void {
    const modalRef = this.modalService.open(FormPointServiceComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...point }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Point de service mis à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormPointServiceComponent, {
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

  private getMockPointsService(): any[] {
    return [
      {
        id: 101,
        ageId: 1,
        nomAgence: 'Siège Central Dakar',
        tpsId: 3,
        nomTypePointService: 'Point de Service Décentralisé',
        nom: 'Guichet Paiement Principal',
        adresse: 'Rez-de-chaussée, Bâtiment Siège',
        horaireOuverture: '08:00 - 16:00',
        estGuichetCaisse: true,
        estActif: true,
      },
      {
        id: 102,
        ageId: 2,
        nomAgence: 'Agence Thiès Sud',
        tpsId: 3,
        nomTypePointService: 'Point de Service Décentralisé',
        nom: 'Centre Collecteur Tivaouane',
        adresse: 'Marché Central, Tivaouane',
        horaireOuverture: '09:00 - 14:00 (Jours de marché)',
        estGuichetCaisse: false,
        estActif: true,
      },
      {
        id: 103,
        ageId: 3,
        nomAgence: 'Agence Ziguinchor',
        tpsId: 3,
        nomTypePointService: 'Point de Service Décentralisé',
        nom: 'Guichet Principal',
        adresse: "Hall d'entrée de l'Agence",
        horaireOuverture: '08:30 - 15:30',
        estGuichetCaisse: true,
        estActif: true,
      },
    ]
  }
}
