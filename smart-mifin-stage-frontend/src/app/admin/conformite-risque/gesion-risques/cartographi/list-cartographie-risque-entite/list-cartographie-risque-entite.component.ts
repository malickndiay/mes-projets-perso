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
import { FormCartographieRisqueEntiteComponent } from '../form-cartographie-risque-entite/form-cartographie-risque-entite.component'

@Component({
  selector: 'app-list-cartographie-risque-entite',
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
  templateUrl: './list-cartographie-risque-entite.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListCartographieRisqueEntiteComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockRisques(), 20)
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

  getRisqueBadgeClass(niveau: string): string {
    const classes: { [key: string]: string } = {
      Critique: 'bg-danger',
      Élevé: 'bg-warning',
      Modéré: 'bg-primary',
      Faible: 'bg-success',
    }
    return classes[niveau] || 'bg-secondary'
  }

  getProbabiliteClass(prob: string): string {
    const classes: { [key: string]: string } = {
      'Très Faible': 'text-success',
      Faible: 'text-info',
      Moyen: 'text-warning',
      Fort: 'text-danger',
    }
    return classes[prob] || 'text-muted'
  }

  openAddModal(size?: any): void {
    const modalRef = this.modalService.open(
      FormCartographieRisqueEntiteComponent,
      { size: size ?? 'xl', backdrop: 'static' }
    )
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau risque ajouté à la cartographie', result)
      }
    })
  }

  openEditModal(risque: any): void {
    const modalRef = this.modalService.open(
      FormCartographieRisqueEntiteComponent,
      { size: 'xl', backdrop: 'static' }
    )
    modalRef.componentInstance.modelData = { ...risque }
    modalRef.componentInstance.isEditMode = true // Mode de revue
    modalRef.result.then((result) => {
      if (result) {
        console.log('Risque mis à jour (revue effectuée)', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(
      FormCartographieRisqueEntiteComponent,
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
    console.log('Export Excel de la cartographie des risques en cours...')
  }

  private getMockRisques(): any[] {
    return [
      {
        id: 'E001',
        creDomaineRisque: 'Opérationnel',
        creDescriptionScenario: 'Erreur de saisie manuelle de montant de prêt',
        nivRiskIdInherent: 3,
        nomRisqueInherent: 'Élevé',
        creProbabilite: 'Moyen',
        creImpact: 'Mineur',
        nivRiskIdResiduel: 2,
        nomRisqueResiduel: 'Modéré',
        creContrôlesExistants: 'Double saisie des montants > 500k FCFA.',
        crePlanMitigation:
          'Automatisation des décaissements et intégration API.',
        creDateRevue: new Date('2024-06-01'),
      },
      {
        id: 'E002',
        creDomaineRisque: 'Crédit',
        creDescriptionScenario:
          'Concentration du portefeuille sur un secteur (Agriculture saisonnière)',
        nivRiskIdInherent: 4,
        nomRisqueInherent: 'Critique',
        creProbabilite: 'Fort',
        creImpact: 'Majeur',
        nivRiskIdResiduel: 3,
        nomRisqueResiduel: 'Élevé',
        creContrôlesExistants:
          'Plafonds sectoriels définis, suivi SCM mensuel.',
        crePlanMitigation:
          'Diversification vers les MSME urbains (commerce et transport).',
        creDateRevue: new Date('2024-04-15'),
      },
      {
        id: 'E003',
        creDomaineRisque: 'Informatique & Cyber',
        creDescriptionScenario:
          'Attaque par rançongiciel sur la base de données',
        nivRiskIdInherent: 3,
        nomRisqueInherent: 'Élevé',
        creProbabilite: 'Faible',
        creImpact: 'Catastrophique',
        nivRiskIdResiduel: 1,
        nomRisqueResiduel: 'Faible',
        creContrôlesExistants:
          'PCA/PRA en place. Sauvegardes externalisées journalières (RPO 30 min).',
        crePlanMitigation: 'Audit de sécurité externe Q3 2024.',
        creDateRevue: new Date('2024-05-20'),
      },
    ]
  }
}
