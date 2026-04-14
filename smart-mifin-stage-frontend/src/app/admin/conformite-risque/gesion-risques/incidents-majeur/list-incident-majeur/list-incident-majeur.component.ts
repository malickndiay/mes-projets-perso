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
import { FormIncidentMajeurComponent } from '../form-incident-majeur/form-incident-majeur.component'

@Component({
  selector: 'app-list-incident-majeur',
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
  templateUrl: './list-incident-majeur.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListIncidentMajeurComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockIncidents(), 20)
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

  getRtoStatusClass(atteint: boolean): string {
    return atteint ? 'bg-success' : 'bg-danger'
  }

  getImpactClass(impact: number): string {
    return impact > 500000
      ? 'text-danger'
      : impact > 0
        ? 'text-warning'
        : 'text-success'
  }

  calculateDuration(start: Date, end: Date): string {
    const diff = end.getTime() - start.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(FormIncidentMajeurComponent, {
      size: size ?? 'xl',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvel incident majeur déclaré', result)
      }
    })
  }

  openEditModal(incident: any): void {
    const modalRef = this.modalService.open(FormIncidentMajeurComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...incident }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Rapport post-mortem mis à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormIncidentMajeurComponent, {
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
    console.log('Export Excel des incidents majeurs en cours...')
  }

  private getMockIncidents(): any[] {
    return [
      {
        id: 'I001',
        creId: 'E004',
        creDomaineRisque: 'Opérationnel',
        incDateDébut: new Date('2024-05-15T10:00:00'),
        incDateFin: new Date('2024-05-15T11:30:00'),
        incImpactFinancier: 50000,
        incDescription:
          "Panne de courant majeure à l'Agence Thiès Sud, entraînant l'arrêt des guichets pendant 90 minutes. Le RTO (2 heures) a été respecté.",
        incDéclarationAutorité: false,
        incRTOAtteint: true, // VRAI [3]
        incRPOAtteint: true, // Simulé
      },
      {
        id: 'I002',
        creId: 'E003',
        creDomaineRisque: 'Informatique & Cyber',
        incDateDébut: new Date('2024-06-10T09:00:00'),
        incDateFin: new Date('2024-06-10T16:00:00'),
        incImpactFinancier: 0,
        incDescription:
          'Erreur critique lors de la mise à jour du serveur de transaction, entraînant une indisponibilité totale du système pendant 7 heures. RTO (4 heures) non atteint.',
        incDéclarationAutorité: true,
        incRTOAtteint: false, // FAUX [3]
        incRPOAtteint: true,
      },
    ]
  }
}
