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
import { FormRapportFinJourneeComponent } from '../form-rapport-fin-journee/form-rapport-fin-journee.component'

@Component({
  selector: 'app-list-rapport-fin-journee',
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
  templateUrl: './list-rapport-fin-journee.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListRapportFinJourneeComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockRapports(), 20)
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

  getStatutConformeBadgeClass(conforme: boolean): string {
    return conforme ? 'bg-success' : 'bg-danger'
  }

  getEcartClass(ecart: number, conforme: boolean): string {
    if (!conforme) return 'text-danger fw-bold'
    if (Math.abs(ecart) > 0) return 'text-warning'
    return 'text-success'
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormRapportFinJourneeComponent, {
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

  viewModel(rapport: any): void {
    const modalRef = this.modalService.open(FormRapportFinJourneeComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...rapport }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Rapport Fin de Journée mis à jour/validé', result)
      }
    })
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockRapports(): any[] {
    return [
      {
        id: 'R001',
        caiId: 1,
        nomCaisse: 'Caisse Principale 1',
        rfjDateCloture: new Date('2024-06-26T17:00:00'),
        rfjSoldeThéorique: 1250000,
        rfjSoldePhysique: 1249500,
        rfjEcart: 500,
        rfjStatutConforme: true,
        rfjMotifEcart: undefined,
        rfjCompteurBilletage: '{"10000": 120, "5000": 9, "500": 10}',
        rfjValidateurId: 503,
        nomValidateur: 'Agent MBENGUE (Superviseur)',
      },
      {
        id: 'R002',
        caiId: 2,
        nomCaisse: 'Guichet Mobile X',
        rfjDateCloture: new Date('2024-06-26T16:30:00'),
        rfjSoldeThéorique: 890000,
        rfjSoldePhysique: 880000,
        rfjEcart: 10000,
        rfjStatutConforme: false,
        rfjMotifEcart:
          'Erreur de décompte dans les pièces, vérification en cours.',
        rfjCompteurBilletage: '{"10000": 80, "5000": 16, "1000": 80}',
        rfjValidateurId: 501,
        nomValidateur: "Agent SOW (Chef d'Agence)",
      },
    ]
  }
}
