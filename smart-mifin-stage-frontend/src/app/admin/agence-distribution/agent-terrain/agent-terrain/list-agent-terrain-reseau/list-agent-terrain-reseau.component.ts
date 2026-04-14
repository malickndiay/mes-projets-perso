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
import { FormAgentTerrainReseauComponent } from '../form-agent-terrain-reseau/form-agent-terrain-reseau.component'

@Component({
  selector: 'app-list-agent-terrain-reseau',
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
  templateUrl: './list-agent-terrain-reseau.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListAgentTerrainReseauComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockAgentsTerrain(), 20)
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
      Actif: 'bg-success',
      Suspendu: 'bg-danger',
      'En Formation': 'bg-info',
    }
    return classes[statut] || 'bg-secondary'
  }

  getKycBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      Validé: 'bg-primary',
      Suspendu: 'bg-danger',
      'En cours': 'bg-warning',
    }
    return classes[statut] || 'bg-secondary'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(FormAgentTerrainReseauComponent, {
      size: size ?? 'lg',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvel agent terrain enregistré', result)
      }
    })
  }

  openEditModal(agent: any): void {
    const modalRef = this.modalService.open(FormAgentTerrainReseauComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...agent }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Agent terrain mis à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormAgentTerrainReseauComponent, {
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

  private getMockAgentsTerrain(): any[] {
    return [
      {
        id: 'RAG001',
        perId: 'AG001',
        nomEmploye: 'SARR',
        ageId: 2,
        nomAgence: 'Agence Thiès Sud',
        atrNomComplet: 'SARR Amadou',
        atrKycStatut: 'Validé',
        atrDateAgrement: new Date('2023-11-01'),
        atrLimiteMaxTransaction: 500000,
        atrFlottantId: 'FLT-005',
        atrTauxCommission: 2.0,
        atrStatut: 'Actif',
        atrDeviceSerial: 'TERM-X890',
      },
      {
        id: 'RAG002',
        perId: undefined,
        nomEmploye: 'NON APPLICABLE',
        ageId: 1,
        nomAgence: 'Siège Central Dakar',
        atrNomComplet: 'Alioune Collecteur (Partenaire)',
        atrKycStatut: 'Validé',
        atrDateAgrement: new Date('2024-03-15'),
        atrLimiteMaxTransaction: 100000,
        atrFlottantId: 'FLT-010',
        atrTauxCommission: 1.5,
        atrStatut: 'Actif',
        atrDeviceSerial: 'TEL-SMT001',
      },
      {
        id: 'RAG003',
        perId: 'AG003',
        nomEmploye: 'ZAMBO',
        ageId: 3,
        nomAgence: 'Agence Ziguinchor',
        atrNomComplet: 'ZAMBO Fatou',
        atrKycStatut: 'En cours',
        atrDateAgrement: undefined,
        atrLimiteMaxTransaction: 1000000,
        atrFlottantId: 'FLT-015',
        atrTauxCommission: 0,
        atrStatut: 'En Formation',
        atrDeviceSerial: 'TAB-T100',
      },
    ]
  }
}
