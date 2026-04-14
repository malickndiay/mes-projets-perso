import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
// Importation des composants et services partagés
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import {
  FormGarantiePretComponent
} from '@/app/admin/octroi-crédit/garanties-pret/form-garanties-pret/form-garanties-pret.component'

// Interface pour typer les garanties de prêt (basée sur 3.06. GARANTIE_PRET)
export interface GarantiePret {
  id: string; // GPT_ID
  demandeCreditId: string; // DCR_ID
  demandeCreditRef: string; // Référence lisible de la demande (Mocké)
  typeGarantieId: number; // TYP_GAR_ID
  typeGarantieNom: string;
  descriptionBien: string; // GPT_DESCRIPTION
  titulaireClientId: string; // GPT_TITULAIRE_CLI_ID
  titulaireClientNom: string; // Nom du client titulaire (Mocké)
  valeurEstimee: number; // GPT_VALEUR_ESTIMEE
  documentLegalRef: string; // GPT_DOCUMENT_LEGAL_REF
  dateEnregistrement: Date; // GPT_DATE_ENREGISTREMENT
  lienCompteBloque: string; // GPT_LIEN_COMPTE_BLOQUE
  statut: 'Actif' | 'Libérée' | 'Réalisée' | 'En cours de réalisation' | 'Refusée'; // GPT_STATUT
}

@Component({
  selector: 'app-list-garantie-pret',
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
  templateUrl: './list-garanties-pret.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListGarantiePretComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  // Observables pour le template
  garantiesPret$: Observable<GarantiePret[]>;
  total$: Observable<number>;

  // Référence aux en-têtes de colonne pour le tri
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<GarantiePret>>;

  constructor(public tableService: TableService<GarantiePret>) {
    this.garantiesPret$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockGarantiesPret(), 20);
  }

  /**
   * Gère l'événement de tri du tableau.
   * @param event L'événement de tri
   */
  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof GarantiePret;
    this.tableService.sortDirection = direction;
  }

  // --- Fonctions utilitaires (badges, modales, etc.) ---
  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'Actif': 'bg-success',
      'Libérée': 'bg-info',
      'Réalisée': 'bg-primary',
      'En cours de réalisation': 'bg-warning',
      'Refusée': 'bg-danger'
    };
    return classes[statut] || 'bg-secondary';
  }

  openAddGarantieModal(size?: any): void {
    const modalRef = this.modalService.open(FormGarantiePretComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        // Ajouter la nouvelle garantie
        console.log('Nouvelle garantie ajoutée', result);
        //this.tableService.addItem(result);
      }
    });
  }

  openEditGarantieModal(garantie: GarantiePret): void {
    const modalRef = this.modalService.open(FormGarantiePretComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.garantiePretData = { ...garantie };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        // Mettre à jour la garantie
        console.log('Garantie mise à jour', result);
        //this.tableService.updateItem(result, 'id');
      }
    });
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormGarantiePretComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.result.then((result) => {
      if (result) {
        // Appliquer les filtres de recherche
        console.log('Filtres appliqués', result);
        //this.tableService.filterItems(result);
      }
    }, () => {
      // Annulation de la recherche
    });
  }

  viewGarantie(garantie: GarantiePret): void {
    console.log('Voir détails de la garantie:', garantie);
  }

  exportToExcel(): void {
    console.log('Export Excel des garanties en cours...');
  }

  // --- Données Mockées (basées sur le Jeu de Données 3.06 [71]) ---
  private getMockGarantiesPret(): GarantiePret[] {
    return [
      {
        id: 'GP001',
        demandeCreditId: 'DR001',
        demandeCreditRef: 'CRD-2024-001',
        typeGarantieId: 1, // Caution Solidaire
        typeGarantieNom: 'Caution Solidaire',
        descriptionBien: 'Caution de M. SALL Fatou, engagement personnel.',
        titulaireClientId: 'CLI006',
        titulaireClientNom: 'SALL Fatou',
        valeurEstimee: 1000000,
        documentLegalRef: 'AUCUNE',
        dateEnregistrement: new Date('2024-06-25'),
        lienCompteBloque: '',
        statut: 'Actif'
      },
      {
        id: 'GP002',
        demandeCreditId: 'DR001',
        demandeCreditRef: 'CRD-2024-001',
        typeGarantieId: 3, // Dépôt de Garantie
        typeGarantieNom: 'Dépôt de Garantie (Cash)',
        descriptionBien: 'Montant bloqué sur le compte épargne EPG001.',
        titulaireClientId: 'CLI001',
        titulaireClientNom: 'DIOP Amadou',
        valeurEstimee: 100000,
        documentLegalRef: 'BLOCAGE CPT EPG001',
        dateEnregistrement: new Date('2024-06-25'),
        lienCompteBloque: 'EPG001',
        statut: 'Actif'
      },
      {
        id: 'GP003',
        demandeCreditId: 'DR002',
        demandeCreditRef: 'CRD-2024-002',
        typeGarantieId: 2, // Nantissement
        typeGarantieNom: 'Nantissement Véhicule',
        descriptionBien: 'Nantissement sur un véhicule utilitaire Toyota Hilux 2022.',
        titulaireClientId: 'CLI005',
        titulaireClientNom: 'AgriPro Senegal SARL',
        valeurEstimee: 15000000,
        documentLegalRef: 'VHC456SEN',
        dateEnregistrement: new Date('2024-03-10'),
        lienCompteBloque: '',
        statut: 'Refusée' // Statut basé sur le JD [71]
      },
      {
        id: 'GP004',
        demandeCreditId: 'DR010',
        demandeCreditRef: 'CRD-2023-010',
        typeGarantieId: 4, // Hypothèque
        typeGarantieNom: 'Hypothèque (Immeuble)',
        descriptionBien: 'Hypothèque de premier rang sur une maison R+1 située à Thiès.',
        titulaireClientId: 'CLI010',
        titulaireClientNom: 'GUEYE Ousmane',
        valeurEstimee: 45000000,
        documentLegalRef: 'ACTE-NOT-987',
        dateEnregistrement: new Date('2023-11-01'),
        lienCompteBloque: '',
        statut: 'Libérée'
      }
    ];
  }
}
