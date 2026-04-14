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
import { FormAgenceComponent } from '../form-agence/form-agence.component'

@Component({
  selector: 'app-list-agence',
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
  templateUrl: './list-agence.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListAgenceComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockAgences(), 20)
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
      Fermé: 'bg-danger',
      'En Construction': 'bg-warning',
    }
    return classes[statut] || 'bg-secondary'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(FormAgenceComponent, {
      size: size ?? 'lg',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle agence enregistrée', result)
      }
    })
  }

  openEditModal(agence: any): void {
    const modalRef = this.modalService.open(FormAgenceComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...agence }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Agence mise à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormAgenceComponent, {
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

  private getMockAgences(): any[] {
    return [
      {
        id: 1,
        instId: 1,
        nomInstitution: 'MicroFinance Sahel',
        code: 'SIEGE',
        nom: 'Siège Central Dakar',
        tpsId: 1,
        nomTypePointService: 'Siège Social',
        adresseComplete: 'Rue 12, Plateau, Dakar',
        geolocalisation: '14.693, -17.448',
        dateOuverture: new Date('2020-01-01'),
        statut: 'Actif',
        directeurId: 'AG002',
        nomDirecteur: 'DIOP (Mamadou)',
        compteBancaire: 'BNQ001-DKR',
        zoneGéographique: 'Région de Dakar',
      },
      {
        id: 2,
        instId: 1,
        nomInstitution: 'MicroFinance Sahel',
        code: 'TIE01',
        nom: 'Agence Thiès Sud',
        tpsId: 2,
        nomTypePointService: 'Agence Régionale',
        adresseComplete: 'Avenue du Sénégal, Thiès',
        geolocalisation: '14.796, -16.924',
        dateOuverture: new Date('2021-05-15'),
        statut: 'Actif',
        directeurId: 'AG005', // FAYE
        nomDirecteur: 'FAYE (Aly)',
        compteBancaire: 'BNQ002-TIE',
        zoneGéographique: 'Région de Thiès',
      },
      {
        id: 3,
        instId: 1,
        nomInstitution: 'MicroFinance Sahel',
        code: 'ZIG01',
        nom: 'Agence Ziguinchor',
        tpsId: 2,
        nomTypePointService: 'Agence Régionale',
        adresseComplete: 'Quartier St Maur, Ziguinchor',
        geolocalisation: '12.585, -16.275',
        dateOuverture: new Date('2022-10-01'),
        statut: 'Actif',
        directeurId: 'AG008', // BITEGHE
        nomDirecteur: 'BITEGHE (Fatou)',
        compteBancaire: 'BNQ003-ZIG',
        zoneGéographique: 'Région de Casamance',
      },
    ]
  }
}
