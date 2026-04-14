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
import { FormPolitiqueOrganisationnelleComponent } from '../form-politique-organisationnelle/form-politique-organisationnelle.component'

@Component({
  selector: 'app-list-politique-organisationnelle',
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
  templateUrl: './list-politique-organisationnelle.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListPolitiqueOrganisationnelleComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockPolitiques(), 20)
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

  getRevueStatusClass(dateRevue: Date): string {
    const diffTime = dateRevue.getTime() - new Date().getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return 'bg-danger' // Expiré
    if (diffDays < 60) return 'bg-warning' // Dans moins de 60 jours
    return 'bg-success' // Conforme
  }

  getRevueStatusLabel(dateRevue: Date): string {
    const diffTime = dateRevue.getTime() - new Date().getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return 'Délai dépassé'
    if (diffDays < 60) return `À réviser (J-${diffDays})`
    return 'Conforme'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(
      FormPolitiqueOrganisationnelleComponent,
      { size: size ?? 'lg', backdrop: 'static' }
    )
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle politique enregistrée', result)
      }
    })
  }

  openEditModal(politique: any): void {
    const modalRef = this.modalService.open(
      FormPolitiqueOrganisationnelleComponent,
      { size: 'lg', backdrop: 'static' }
    )
    modalRef.componentInstance.modelData = { ...politique }
    modalRef.componentInstance.isEditMode = true // Mode de revue
    modalRef.result.then((result) => {
      if (result) {
        console.log('Politique mise à jour (nouvelle version/revue)', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(
      FormPolitiqueOrganisationnelleComponent,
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
    console.log('Export Excel des politiques organisationnelles en cours...')
  }

  private getMockPolitiques(): any[] {
    return [
      {
        id: 'P001',
        polTitre: 'Politique de Crédit',
        polDateApprobation: new Date('2024-01-01'),
        polVersion: '3.0',
        polProchaineRevue: new Date('2025-01-01'),
        polUtilisateurResponsable: 305,
        nomResponsable: "Diouf (Chef d'Agence)",
        polDocumentRef: 'GED/POL/CRD/V3.0.pdf',
        polObligationFormation: true,
      },
      {
        id: 'P002',
        polTitre: 'Politique LBC/FT',
        polDateApprobation: new Date('2024-06-20'),
        polVersion: '1.1',
        polProchaineRevue: new Date('2025-06-20'),
        polUtilisateurResponsable: 3,
        nomResponsable: 'ZAMBO (Responsable Conformité)',
        polDocumentRef: 'GED/POL/LBCFT/V1.1.pdf',
        polObligationFormation: true,
      },
      {
        id: 'P003',
        polTitre: 'Charte du Comité des Risques',
        polDateApprobation: new Date('2023-11-05'),
        polVersion: '2.0',
        polProchaineRevue: new Date('2024-11-05'),
        polUtilisateurResponsable: 3,
        nomResponsable: 'ZAMBO (Responsable Conformité)',
        polDocumentRef: 'GED/POL/COMITE/V2.0.pdf',
        polObligationFormation: false,
      },
    ]
  }
}
