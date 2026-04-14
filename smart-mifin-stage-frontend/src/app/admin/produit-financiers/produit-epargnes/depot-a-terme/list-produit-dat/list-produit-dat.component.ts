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
import { FormProduitDatComponent } from '../form-produit-dat/form-produit-dat.component'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-list-produit-dat',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    DatePipe,
    DecimalPipe,
    FormsModule,
    RouterLink,
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-produit-dat.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListProduitDatComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = this.tableService.total$
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockProduitsDat(), 20)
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
      Actif: 'bg-success',
      Inactif: 'bg-secondary',
      'En Révision': 'bg-warning',
    }
    return classes[statut] || 'bg-secondary'
  }

  getRenouvellementBadgeClass(type: string): string {
    if (type.includes('Automatique')) return 'bg-primary'
    return 'bg-info'
  }

  openAddProductModal(size?: any): void {
    const modalRef = this.modalService.open(FormProduitDatComponent, {
      size: size ?? 'xl',
      backdrop: 'static',
    })
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau produit DAT ajouté', result)
      }
    })
  }

  openEditProductModal(produit: any): void {
    const modalRef = this.modalService.open(FormProduitDatComponent, {
      size: 'xl',
      backdrop: 'static',
    })
    modalRef.componentInstance.modelData = { ...produit }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Produit DAT mis à jour', result)
      }
    })
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormProduitDatComponent, {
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

  viewModel(produit: any): void {
    console.log('Voir détails du produit DAT:', produit)
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...')
  }

  private getMockProduitsDat(): any[] {
    return [
      {
        id: 'DAT01',
        prdId: 'P004',
        nomProduit: 'DAT 6 Mois',
        statut: 'Actif',
        dureeMinJours: 180,
        dureeMaxJours: 180,
        tauxSpecial: 5.0,
        conditionsRetraitAnticipe: 'Pénalité de 3% si retrait avant terme.',
        fraisRetraitId: 13,
        nomFraisRetrait: 'Frais de Retrait Anticipé',
        typeRenouvellement: 'Automatique (Capital seulement)',
      },
      {
        id: 'DAT02',
        prdId: 'P008',
        nomProduit: 'DAT Annuel',
        statut: 'En Révision',
        dureeMinJours: 365,
        dureeMaxJours: 365,
        tauxSpecial: 6.5,
        conditionsRetraitAnticipe:
          'Interdiction de retrait anticipé, sauf cas de force majeure.',
        fraisRetraitId: 13,
        nomFraisRetrait: 'Frais de Retrait Anticipé',
        typeRenouvellement: 'Manuel',
      },
      {
        id: 'DAT03',
        prdId: 'P011',
        nomProduit: 'DAT Long Terme 3 ans',
        statut: 'Actif',
        dureeMinJours: 1095,
        dureeMaxJours: 1095,
        tauxSpecial: 7.0,
        conditionsRetraitAnticipe:
          'Taux pénalité réduit (1%) si retrait après 1 an.',
        fraisRetraitId: 13,
        nomFraisRetrait: 'Frais de Retrait Anticipé',
        typeRenouvellement: 'Automatique (Capital et Intérêts)',
      },
    ]
  }
}
