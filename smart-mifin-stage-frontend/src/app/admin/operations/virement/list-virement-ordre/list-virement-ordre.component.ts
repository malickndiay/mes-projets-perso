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
import { FormVirementOrdreComponent } from '../form-virement-ordre/form-virement-ordre.component'

@Component({
  selector: 'app-list-virement-ordre',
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
  templateUrl: './list-virement-ordre.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListVirementOrdreComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockVirements(), 20)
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
      Exécuté: 'bg-success',
      'En attente': 'bg-info',
      Filtré: 'bg-primary',
      Rejeté: 'bg-danger',
    }
    return classes[statut] || 'bg-secondary'
  }

  getControleSanctionBadgeClass(controle: boolean, statut: string): string {
    if (controle) return 'bg-success'
    if (statut === 'Rejeté') return 'bg-danger'
    return 'bg-warning'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(FormVirementOrdreComponent, {
      size: size ?? 'xl',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvel ordre de virement enregistré', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormVirementOrdreComponent, {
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

  viewModel(virement: any): void {
    const modalRef = this.modalService.open(FormVirementOrdreComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...virement }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Virement mis à jour/Traité', result)
      }
    })
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockVirements(): any[] {
    return [
      {
        id: 'V001',
        trxId: 'T005',
        cliIdEmetteur: 'CLI001',
        nomClientEmetteur: 'DIOP Amadou',
        montant: 150000,
        beneficiaireNom: 'Banque XYZ',
        beneficiaireCompte: '1234567890',
        banqueBeneficiaire: 'BOA SENEGAL',
        type: 'National',
        statut: 'Exécuté',
        dateExecutionPrevue: new Date('2024-06-25'),
        dateExecutionReelle: new Date('2024-06-25T11:00:00'),
        controleSanction: true,
        referenceCompensation: 'GIMAC240625A',
        ordreMasseId: undefined,
      },
      {
        id: 'V002',
        trxId: 'T006',
        cliIdEmetteur: 'CLI005',
        nomClientEmetteur: 'AgriPro Senegal SARL',
        montant: 2000000,
        beneficiaireNom: 'Compte Interne',
        beneficiaireCompte: 'EPG008',
        banqueBeneficiaire: 'Banque Centrale',
        type: 'Interne',
        statut: 'Exécuté',
        dateExecutionPrevue: new Date('2024-06-26'),
        dateExecutionReelle: new Date('2024-06-26T09:30:00'),
        controleSanction: true,
        referenceCompensation: undefined,
        ordreMasseId: undefined,
      },
      {
        id: 'V003',
        trxId: 'T007',
        cliIdEmetteur: 'CLI004',
        nomClientEmetteur: 'ONANA Moussa',
        montant: 10000000,
        beneficiaireNom: 'Global Supplier INC',
        beneficiaireCompte: 'US123456789',
        banqueBeneficiaire: 'US Bank',
        type: 'International',
        statut: 'Rejeté',
        dateExecutionPrevue: new Date('2024-06-27'),
        dateExecutionReelle: undefined,
        controleSanction: false,
        referenceCompensation: undefined,
        ordreMasseId: undefined,
      },
    ]
  }
}
