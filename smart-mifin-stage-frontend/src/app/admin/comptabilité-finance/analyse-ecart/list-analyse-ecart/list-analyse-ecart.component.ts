import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormAnalyseEcartComponent } from '../form-analyse-ecart/form-analyse-ecart.component';

export interface AnalyseEcart {
  id: string; // AEC_ID [1]
  budId: string; // BUD_ID [1]
  budgetNom: string; // Nom du compte GL budgétisé (pour affichage)
  dateAnalyse: Date; // AEC_DATE_ANALYSE [1]
  ecartCalcule: number; // AEC_ECART_CALCULE (Réalisé - Prévu) [1]
  seuilDepasse: boolean; // AEC_SEUIL_DEPASSE [5]
  justification: string; // AEC_JUSTIFICATION [5]
  actionCorrectrice: string; // AEC_ACTION_CORRECTRICE [5]
  pccId: number; // PCC_ID du budget concerné [5]
}

@Component({
  selector: 'app-list-analyse-ecart',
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
  templateUrl: './list-analyse-ecart.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListAnalyseEcartComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  analyses$: Observable<AnalyseEcart[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<AnalyseEcart>>;

  constructor(public tableService: TableService<AnalyseEcart>) {
    this.analyses$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockAnalyses(), 20);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof AnalyseEcart;
    this.tableService.sortDirection = direction;
  }

  getEcartClass(ecart: number): string {
    // Si l'écart est (Réalisé - Prévu), un écart négatif signifie que la réalisation est INFÉRIEURE à la prévision.
    if (ecart < 0) {
      return 'text-success'; // Sous-dépense ou Produit non réalisé (moins que prévu)
    }
    if (ecart > 0) {
      return 'text-danger'; // Sur-dépense ou Produit sur-réalisé (plus que prévu)
    }
    return 'text-primary';
  }

  getSeuilBadgeClass(seuilDepasse: boolean): string {
    return seuilDepasse ? 'bg-danger' : 'bg-success';
  }

  openAddAecModal(size?: any): void {
    const modalRef = this.modalService.open(FormAnalyseEcartComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle analyse ajoutée', result);
      }
    });
  }

  openEditAecModal(aec: AnalyseEcart): void {
    const modalRef = this.modalService.open(FormAnalyseEcartComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.aecData = { ...aec };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Analyse mise à jour', result);
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormAnalyseEcartComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.componentInstance.search.subscribe((filters: any) => {
      console.log('Filtres de recherche appliqués:', filters);
      //this.tableService.filterItems(filters);
      modalRef.close();
    });
  }

  viewAnalyse(aec: AnalyseEcart): void {
    console.log('Voir détails de l\'analyse d\'écart:', aec);
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }

  private getMockAnalyses(): any[] {
    // Jeu de données basé sur 6.05 [5] et 6.04 [6]
    return [
      {
        id: 'AE001',
        budId: 'B001', // Charge de Personnel (621000)
        budgetNom: 'Charges de Personnel 2024',
        dateAnalyse: new Date('2024-06-30'),
        ecartCalcule: -500000, // Réalisé < Prévu (Bon pour une Charge) [5]
        seuilDepasse: false, // FAUX [5]
        justification: "Économie due à un poste non pourvu au premier semestre.",
        actionCorrectrice: "Réaffectation des fonds non utilisés au budget Formation.",
        pccId: 621000,
      },
      {
        id: 'AE002',
        budId: 'B002', // Produits sur Frais (701000)
        budgetNom: 'Produits sur Frais 2024',
        dateAnalyse: new Date('2024-06-30'),
        ecartCalcule: -3800000, // Réalisé < Prévu (Mauvais pour un Produit) [5]
        seuilDepasse: true, // VRAI [5]
        justification: "Forte sous-réalisation des produits de frais en raison d'une baisse des décaissements de prêts.",
        actionCorrectrice: "Lancement d'une campagne de micro-crédit ciblé au T3.",
        pccId: 701000,
      },
      {
        id: 'AE003',
        budId: 'B003', // Achats Fournitures (611000)
        budgetNom: 'Achats Fournitures 2024',
        dateAnalyse: new Date('2024-06-30'),
        ecartCalcule: 150000, // Réalisé > Prévu (Sur-dépense pour une Charge)
        seuilDepasse: true,
        justification: "Achat imprévu de matériel informatique suite à une panne.",
        actionCorrectrice: "Négociation de remises sur les prochaines commandes de fournitures.",
        pccId: 611000,
      }
    ];
  }
}
