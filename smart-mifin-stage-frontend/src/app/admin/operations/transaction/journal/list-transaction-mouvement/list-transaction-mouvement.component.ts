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
import { FormTransactionMouvementComponent } from '../form-transaction-mouvement/form-transaction-mouvement.component'

@Component({
  selector: 'app-list-transaction-mouvement',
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
  templateUrl: './list-transaction-mouvement.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListTransactionMouvementComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockTransactions(), 20)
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
      Validée: 'bg-success',
      'En Attente': 'bg-warning',
      Rejetée: 'bg-danger',
      Annulée: 'bg-secondary',
    }
    return classes[statut] || 'bg-secondary'
  }

  getLBCFTBadgeClass(conforme: boolean): string {
    return conforme ? 'bg-success' : 'bg-danger'
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormTransactionMouvementComponent, {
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

  viewModel(transaction: any): void {
    const modalRef = this.modalService.open(FormTransactionMouvementComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...transaction }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Transaction mise à jour', result)
      }
    })
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockTransactions(): any[] {
    return [
      {
        id: 'T001',
        cliId: 'CLI001',
        nomClient: 'DIOP',
        cptId: 'EPG001',
        trxTypeId: 101,
        nomTypeTrx: 'Dépôt sur Compte Épargne',
        canId: 1,
        nomCanal: 'Guichet Agence',
        trxMontantBrut: 50000,
        trxMontantFrais: 0,
        trxMontantNet: 50000,
        trxDateHeure: new Date('2024-06-26T10:00:00'),
        trxStatut: 'Validée',
        trxUtilisateurId: 501,
        trxAgenceId: 1,
        trxConformeLbCft: true,
        trxRefExterne: null,
        ecrComptaId: 'EC001',
      },
      {
        id: 'T002',
        cliId: 'CLI003',
        nomClient: 'BITEGHE',
        cptId: 'L003',
        trxTypeId: 202,
        nomTypeTrx: 'Décaissement Prêt',
        canId: 3,
        nomCanal: 'Mobile Money',
        trxMontantBrut: 50000,
        trxMontantFrais: 500,
        trxMontantNet: 49500,
        trxDateHeure: new Date('2024-06-26T11:30:00'),
        trxStatut: 'Validée',
        trxUtilisateurId: 502,
        trxAgenceId: 3,
        trxConformeLbCft: true,
        trxRefExterne: 'MM240626A123',
        ecrComptaId: 'EC002',
      },
      {
        id: 'T003',
        cliId: 'CLI004',
        nomClient: 'ONANA',
        cptId: 'EPG004',
        trxTypeId: 102,
        nomTypeTrx: 'Retrait sur Compte Épargne',
        canId: 1,
        nomCanal: 'Guichet Agence',
        trxMontantBrut: 500000,
        trxMontantFrais: 0,
        trxMontantNet: 500000,
        trxDateHeure: new Date('2024-06-26T14:00:00'),
        trxStatut: 'Rejetée',
        trxUtilisateurId: 501,
        trxAgenceId: 1,
        trxConformeLbCft: false,
        trxMotifRejet: 'Plafond LBC/FT dépassé',
        trxRefExterne: null,
        ecrComptaId: null,
      },
      {
        id: 'T004',
        cliId: 'CLI002',
        nomClient: 'Tontine Marché',
        cptId: 'L005',
        trxTypeId: 201,
        nomTypeTrx: 'Remboursement Prêt',
        canId: 4,
        nomCanal: 'Agent Terrain',
        trxMontantBrut: 15000,
        trxMontantFrais: 0,
        trxMontantNet: 15000,
        trxDateHeure: new Date('2024-06-26T15:30:00'),
        trxStatut: 'Validée',
        trxUtilisateurId: 505,
        trxAgenceId: 2,
        trxConformeLbCft: true,
        trxRefExterne: null,
        ecrComptaId: 'EC003',
      },
    ]
  }
}
