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
import { FormSuiviVisiteTerrainComponent } from '../form-suivi-visite-terrain/form-suivi-visite-terrain.component'

@Component({
  selector: 'app-list-suivi-visite-terrain',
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
  templateUrl: './list-suivi-visite-terrain.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListSuiviVisiteTerrainComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockSuivisVisites(), 20)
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

  getSynchroBadgeClass(statut: string): string {
    return statut === 'Synchronisé' ? 'bg-success' : 'bg-warning'
  }

  getTypeBadgeClass(type: string): string {
    const classes: { [key: string]: string } = {
      Recouvrement: 'bg-danger',
      Transaction: 'bg-primary',
      'Évaluation Crédit': 'bg-info',
      'KYC/Rafraîchissement': 'bg-warning',
      Prospection: 'bg-secondary',
    }
    return classes[type] || 'bg-secondary'
  }

  openAddModal(size?: any): void {
    // Le formulaire est principalement utilisé pour l'enregistrement manuel des rapports terrain
    const modalRef = this.modalService.open(FormSuiviVisiteTerrainComponent, {
      size: size ?? 'lg',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau rapport de visite terrain enregistré', result)
      }
    })
  }

  openEditModal(visite: any): void {
    const modalRef = this.modalService.open(FormSuiviVisiteTerrainComponent, {
      size: 'lg',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...visite }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Rapport de visite mis à jour/synchronisé', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormSuiviVisiteTerrainComponent, {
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

  private getMockSuivisVisites(): any[] {
    return [
      {
        id: 'V001',
        atrId: 'RAG001',
        nomAgent: 'SARR Amadou',
        cliId: 'CLI001',
        nomClient: 'DIOP',
        touId: 'T001',
        visDateHeureReelle: new Date('2024-06-27T10:00:00'),
        visType: 'Recouvrement',
        visRapportTexte:
          'Le client a confirmé la promesse de paiement pour J+5. État des stocks vérifié.',
        visGeolocalisationReelle: '14.693, -17.448',
        visStatutSynchro: 'Synchronisé',
        trxId: undefined,
      },
      {
        id: 'V002',
        atrId: 'RAG001',
        nomAgent: 'SARR Amadou',
        cliId: 'CLI010',
        nomClient: 'SYLLA',
        touId: 'T001',
        visDateHeureReelle: new Date('2024-06-27T10:45:00'),
        visType: 'Transaction',
        visRapportTexte:
          "Dépôt d'épargne de 15,000 FCFA effectué via terminal.",
        visGeolocalisationReelle: '14.695, -17.450',
        visStatutSynchro: 'En attente de synchronisation (offline)',
        trxId: 'T015 (futur)',
      },
      {
        id: 'V003',
        atrId: 'RAG002',
        nomAgent: 'Alioune Collecteur',
        cliId: 'CLI003',
        nomClient: 'BITEGHE',
        touId: 'T002',
        visDateHeureReelle: new Date('2024-06-25T15:30:00'),
        visType: 'KYC/Rafraîchissement',
        visRapportTexte:
          "Mise à jour de l'adresse et vérification de la nouvelle pièce d'identité.",
        visGeolocalisationReelle: '14.690, -17.452',
        visStatutSynchro: 'Synchronisé',
        trxId: undefined,
      },
    ]
  }
}
