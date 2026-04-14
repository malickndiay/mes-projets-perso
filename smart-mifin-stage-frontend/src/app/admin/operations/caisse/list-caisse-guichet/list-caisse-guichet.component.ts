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
import { FormCaisseGuichetComponent } from '@/app/admin/operations/caisse/form-caisse-guichet/form-caisse-guichet.component'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-list-caisse-guichet',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    RouterLink,
    DatePipe,
    DecimalPipe,
    FormsModule,
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-caisse-guichet.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListCaisseGuichetComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockCaisses(), 20)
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
      Ouvert: 'bg-success',
      Fermé: 'bg-secondary',
      'En Suspension': 'bg-warning',
    }
    return classes[statut] || 'bg-secondary'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(FormCaisseGuichetComponent, {
      size: size ?? 'lg',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau guichet ajouté', result)
      }
    })
  }

  openEditModal(caisse: any): void {
    const modalRef = this.modalService.open(FormCaisseGuichetComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...caisse }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Guichet mis à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormCaisseGuichetComponent, {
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

  viewModel(caisse: any): void {
    console.log('Voir détails du guichet:', caisse)
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockCaisses(): any[] {
    return [
      {
        id: 1,
        ageId: 1,
        nomAgence: 'Siège Central',
        utilisateurActuelId: 501,
        nomCaissier: 'Agent SOW',
        statut: 'Ouvert',
        soldeOuverture: 100000,
        limiteMaxEspeces: 5000000,
        cptIdCompteBancaire: 'BNQ001',
        dateOuverture: new Date('2024-06-26T08:00:00'),
      },
      {
        id: 2,
        ageId: 3,
        nomAgence: 'Agence Rurale Nord',
        utilisateurActuelId: 502,
        nomCaissier: 'Agent NDIAYE',
        statut: 'Ouvert',
        soldeOuverture: 50000,
        limiteMaxEspeces: 1000000,
        cptIdCompteBancaire: 'BNQ003',
        dateOuverture: new Date('2024-06-26T08:30:00'),
      },
      {
        id: 3,
        ageId: 1,
        nomAgence: 'Siège Central',
        utilisateurActuelId: 503,
        nomCaissier: 'Agent MBENGUE',
        statut: 'Fermé',
        soldeOuverture: 200000,
        limiteMaxEspeces: 5000000,
        cptIdCompteBancaire: 'BNQ001',
        dateOuverture: new Date('2024-06-25T08:00:00'),
      },
    ]
  }
}
