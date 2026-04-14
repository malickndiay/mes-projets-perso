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
import { FormListeClientsSanctionnesComponent } from '../form-liste-clients/form-liste-clients.component'

@Component({
  selector: 'app-list-clients-sanctionnes',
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
  templateUrl: './list-clients-sanctionnes.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListClientsSanctionnesComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockSanctions(), 20)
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

  getStatutGelBadgeClass(gel: boolean, levee: Date | undefined): string {
    if (levee) return 'bg-info'
    return gel ? 'bg-danger' : 'bg-warning'
  }

  getStatutLabel(gel: boolean, levee: Date | undefined): string {
    if (levee) return 'Levée de Sanction'
    return gel ? 'ACTIFS (GEL)' : 'Vigilance Renforcée'
  }

  openEditModal(sanction: any): void {
    const modalRef = this.modalService.open(
      FormListeClientsSanctionnesComponent,
      { size: 'xl', backdrop: 'static' }
    )
    modalRef.componentInstance.modelData = { ...sanction }
    modalRef.componentInstance.isEditMode = true // Mode Suivi / Levée de Sanction
    modalRef.result.then((result) => {
      if (result) {
        console.log('Fiche de sanction mise à jour/levée enregistrée', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(
      FormListeClientsSanctionnesComponent,
      { size: 'lg', backdrop: 'static' }
    )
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

  private getMockSanctions(): any[] {
    return [
      {
        id: 'S001',
        cliId: 'CLI004',
        nomClient: 'ONANA (Moussa SARR)',
        lisSanId: 1,
        nomListe: 'Liste ONU',
        lcsDateHit: new Date('2024-06-20T09:00:00'),
        lcsStatutGel: true,
        lcsJustificationBlocage:
          "Hit de nom et de date de naissance similaire à une personne ciblée par l'ONU. Gel des avoirs et transactions préventif en attente d'enquête.",
        dcoId: undefined,
        lcsDateLevee: undefined,
      },
      {
        id: 'S002',
        cliId: 'CLI005',
        nomClient: 'AgriPro Senegal SARL',
        lisSanId: 2,
        nomListe: 'Liste Nationale PEP',
        lcsDateHit: new Date('2024-05-10T14:30:00'),
        lcsStatutGel: false,
        lcsJustificationBlocage:
          'Hit potentiel lié à un BE (Bénéficiaire Effectif) ayant des liens familiaux avec une personnalité politique locale. Gel non appliqué, vigilance renforcée.',
        dcoId: undefined,
        lcsDateLevee: new Date('2024-05-12T10:00:00'),
      },
    ]
  }
}
