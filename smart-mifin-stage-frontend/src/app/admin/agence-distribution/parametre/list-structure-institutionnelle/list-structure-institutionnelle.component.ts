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
import { Observable, of } from 'rxjs'
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component'
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component'
import {
  NgbdSortableHeader,
  type SortEvent,
} from '@/app/core/directive/sortable.directive'
import { TableService } from '@/app/core/service/table.service'
import { FormStructureInstitutionnelleComponent } from '../form-structure-institutionnelle/form-structure-institutionnelle.component'

@Component({
  selector: 'app-list-structure-institutionnelle',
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
  templateUrl: './list-structure-institutionnelle.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe],
})
export class ListStructureInstitutionnelleComponent implements OnInit {
  private readonly modalService = inject(NgbModal)
  produits$: Observable<any[]>
  total$: Observable<number>
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>

  constructor(public tableService: TableService<any>) {
    this.produits$ = this.tableService.items$
    this.total$ = of(1) // Toujours un seul enregistrement
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockStructure(), 1)
  }

  onSort(event: SortEvent<any>) {
    // Le tri n'est pas applicable pour cette entité unique.
  }

  openEditModal(structure: any): void {
    // Le formulaire doit être adapté pour éditer, pas créer.
    const modalRef = this.modalService.open(
      FormStructureInstitutionnelleComponent,
      { size: 'lg', backdrop: 'static' }
    )
    modalRef.componentInstance.modelData = { ...structure }
    modalRef.componentInstance.isEditMode = true
    modalRef.result.then((result) => {
      if (result) {
        console.log('Structure institutionnelle mise à jour', result)
        // Réactualiser les données (non implémenté dans le mock)
      }
    })
  }

  // Jeu de Données : P.34. STRUCTURE_INSTITUTIONNELLE [3, 4]
  private getMockStructure(): any[] {
    return [
      {
        id: 1,
        instNom: 'MicroFinance Sahel',
        instCodePrudentiel: 'SFL001',
        instCatégorieEmf: 2,
        instDateAgrément: new Date('2019-01-01'),
        instCapitalSocial: 500000000,
        instAutoritéMonétaire: 'BCEAO',
        instDevisePrincipale: 'XOF',
      },
    ]
  }
}
