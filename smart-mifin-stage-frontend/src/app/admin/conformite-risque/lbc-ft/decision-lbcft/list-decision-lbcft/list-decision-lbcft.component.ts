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
import { FormDecisionLBCFTComponent } from '../form-decision-lbcft/form-decision-lbcft.component'

@Component({
  selector: 'app-list-decision-lbcft',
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
  templateUrl: './list-decision-lbcft.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListDecisionLBCFTComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockDecisions(), 20)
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

  getActionBadgeClass(action: string): string {
    const classes: { [key: string]: string } = {
      'Clôture sans suite': 'bg-success',
      'Refus transaction': 'bg-warning',
      'Vigilance Renforcée': 'bg-primary',
      'Déclaration de Soupçon (DS)': 'bg-danger',
      "Gel d'Avoirs": 'bg-danger',
    }
    return classes[action] || 'bg-secondary'
  }

  openViewModal(decision: any): void {
    const modalRef = this.modalService.open(FormDecisionLBCFTComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...decision }
    modalRef.componentInstance.isEditMode = false // Lecture seule
    modalRef.result.then((result) => {
      if (result) {
        console.log('Décision réexaminée', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormDecisionLBCFTComponent, {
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
    console.log('Export Excel des décisions en cours...')
  }

  private getMockDecisions(): any[] {
    return [
      {
        id: 'D001',
        alrId: 'A001',
        descriptionAlerte: 'Structuration de dépôts sous le seuil (DIOP)',
        decLbcDate: new Date('2024-06-26T15:00:00'),
        decLbcAction: 'Clôture sans suite',
        decLbcJustification:
          'Paiement régulier de dettes familiales justifié par les reçus et le profil KYC du client.',
        decLbcDeclarationDS: false,
        decLbcRefDS: undefined,
        decLbcStatutConservation: 'Archivé',
      },
      {
        id: 'D002',
        alrId: 'A002',
        descriptionAlerte:
          'Virements sortants répétés vers pays à risque (ONANA)',
        decLbcDate: new Date('2024-06-26T16:30:00'),
        decLbcAction: 'Vigilance Renforcée',
        decLbcJustification:
          'Le virement vers le pays à risque a une justification commerciale (achat de matériel), mais le compte doit être soumis à une surveillance transactionnelle mensuelle.',
        decLbcDeclarationDS: false,
        decLbcRefDS: undefined,
        decLbcStatutConservation: 'Archivé',
      },
      {
        id: 'D003',
        alrId: 'A004',
        descriptionAlerte:
          'Flux entrants non justifiés, lien avec PEP à risque',
        decLbcDate: new Date('2024-06-28T10:00:00'),
        decLbcAction: 'Déclaration de Soupçon (DS)',
        decLbcJustification:
          'Fonds non justifiés, lien avéré avec PEP à risque. Décision de transmission immédiate à la Cellule de Renseignement Financier (CRF).',
        decLbcDeclarationDS: true,
        decLbcRefDS: 'DS/SFL/2024/005',
        decLbcStatutConservation: 'Archivé',
      },
    ]
  }
}
