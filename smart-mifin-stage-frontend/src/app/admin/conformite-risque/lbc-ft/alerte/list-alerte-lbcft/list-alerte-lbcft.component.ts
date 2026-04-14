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
import { FormAlerteLBCFTComponent } from '../form-alerte-lbcft/form-alerte-lbcft.component'

@Component({
  selector: 'app-list-alerte-lbcft',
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
  templateUrl: './list-alerte-lbcft.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListAlerteLBCFTComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockAlertes(), 20)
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
      Ouverte: 'bg-danger',
      'En Enquête': 'bg-warning',
      'Faux Positif': 'bg-info',
      'Clôturée (avec décision)': 'bg-success',
    }
    return classes[statut] || 'bg-secondary'
  }

  getRisqueBadgeClass(niveau: string): string {
    const classes: { [key: string]: string } = {
      Élevé: 'bg-danger',
      Moyen: 'bg-warning',
      Faible: 'bg-primary',
    }
    return classes[niveau] || 'bg-secondary'
  }

  openInvestigateModal(alerte: any): void {
    const modalRef = this.modalService.open(FormAlerteLBCFTComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...alerte }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Alerte mise à jour/décision prise', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormAlerteLBCFTComponent, {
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

  private getMockAlertes(): any[] {
    return [
      {
        id: 'A001',
        cliId: 'CLI001',
        nomClient: 'DIOP',
        typLbcId: 1,
        nomTypologie: 'STRUC-DEP (Structuration dépôts en espèces)',
        alrDateHeure: new Date('2024-06-25T10:00:00'),
        alrDescription:
          'Cinq dépôts en espèces de 90 000 FCFA effectués en 3 jours, totalisant 450 000 FCFA, juste sous le seuil réglementaire de 500 000 FCFA.',
        alrStatut: 'En Enquête',
        alrNiveauRisque: 'Moyen',
        alrAgentConformiteId: 401,
        decLbcId: undefined,
      },
      {
        id: 'A002',
        cliId: 'CLI004',
        nomClient: 'ONANA',
        typLbcId: 2,
        nomTypologie:
          'VIRT-RISK (Virements sortants répétés vers pays à risque)',
        alrDateHeure: new Date('2024-06-25T11:30:00'),
        alrDescription:
          'Tentative de virement de 10 millions FCFA vers un pays de la liste noire réglementaire.',
        alrStatut: 'Ouverte',
        alrNiveauRisque: 'Élevé',
        alrAgentConformiteId: 401,
        decLbcId: undefined,
      },
      {
        id: 'A003',
        cliId: 'CLI005',
        nomClient: 'AgriPro Senegal SARL',
        typLbcId: 3,
        nomTypologie: 'PIC-ACTV (Pics d’activité soudains non justifiés)',
        alrDateHeure: new Date('2024-06-26T09:00:00'),
        alrDescription:
          'Réception d’un transfert de 5 millions FCFA, le montant est inhabituel par rapport au profil MSME - Agriculture.',
        alrStatut: 'Faux Positif',
        alrNiveauRisque: 'Faible',
        alrAgentConformiteId: 402,
        decLbcId: 'D001',
      },
    ]
  }
}
