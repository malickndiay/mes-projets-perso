import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
// Les composants et services partagés de l'architecture 'Agent' sont utilisés ci-dessous.
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormDemandeCreditComponent } from '../form-demande-credit/form-demande-credit.component';
import { Router } from '@angular/router';
// NOTE: L'interface DemandeCredit (correspondant à l'entité DCR_ID [9]) n'est pas importée.
type DemandeCredit = any;



@Component({
  selector: 'app-list-demande-credit',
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
    FormDemandeCreditComponent
  ],
  templateUrl: './list-demande-credit.component.html',
  styles: ``,
  providers: [TableService, DecimalPipe]
})
export class ListDemandeCreditComponent implements OnInit {
  private readonly modalService = inject(NgbModal);

  // Utilisation de TableService<any> pour se conformer à l'absence de l'interface typée
  demandes$: Observable<DemandeCredit[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<DemandeCredit>>;


  constructor(public tableService: TableService<DemandeCredit> , private router: Router,) {
    this.demandes$ = this.tableService.items$;
    this.total$ = this.tableService.total$;

  }

  ngOnInit(): void {
    // Initialisation avec données mockées, simulant le chargement initial
    this.tableService.setItems(this.getMockDemandes(), 20);
  }

  onSort(event: SortEvent<any>) { // onSort basé sur ListClientComponent [15]
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column;
    this.tableService.sortDirection = direction;
  }

  // --- Fonctions utilitaires (badges, modales, etc.) ---

  getStatutBadgeClass(statut: string): string { // Basé sur getStatutBadgeClass de ListClientComponent [15]
    // Statuts basés sur P.10 STATUTS_DEMANDE_CREDIT [16]
    const classes: { [key: string]: string } = {
      'Soumise': 'bg-info',
      'En Instruction': 'bg-primary',
      'En Comité': 'bg-secondary',
      'Approuvée': 'bg-success',
      'Refusée': 'bg-danger',
      'Décaissée': 'bg-dark',
      'Annulée': 'bg-warning'
    };
    return classes[statut] || 'bg-secondary';
  }

  openAddDemandeCreditModal(size?: any): void { // Basé sur openAddClientModal [17]
    const modalRef = this.modalService.open(FormDemandeCreditComponent, { size: size ?? 'xl', backdrop: 'static' });
    modalRef.componentInstance.isEditMode = false;
    modalRef.result.then((result: DemandeCredit) => {
      if (result) {
        console.log('Nouvelle demande ajoutée', result);

      }
    });
  }

  openEditDemandeCreditModal(demande: DemandeCredit): void { // Basé sur openEditClientModal [18]
    const modalRef = this.modalService.open(FormDemandeCreditComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.demandeData = { ...demande };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result: DemandeCredit) => {
      if (result) {
        console.log('Demande mise à jour', result);
        // La mise à jour doit se faire sur l'ID de la demande

      }
    });
  }

  openSearchModal(): void { // Basé sur openSearchModal de ListClientComponent [19]
    const modalRef = this.modalService.open(FormDemandeCreditComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
    modalRef.result.then((criteria: any) => {
      if (criteria) {
        this.performSearch(criteria);
      }
    });
  }

  performSearch(criteria: any): void {
    console.log('Critères de recherche appliqués:', criteria);
    // Dans l'architecture Agent, la recherche dynamique est gérée par TableService.

  }

  viewDemande(demande: DemandeCredit): void { // Basé sur viewClient [20]
    console.log('Voir détails de la demande:', demande);
    // Logique pour ouvrir une modale de visualisation détaillée
  }

  exportToExcel(): void { // Basé sur exportToExcel [20]
    console.log('Export Excel des demandes de crédit en cours...');
  }

  // --- Données Mockées (basées sur les sources 3.01 Jeu de Données [2]) ---
  private getMockDemandes(): DemandeCredit[] {
    return [
      {
        id: 'DR001',
        clientId: 'CLI001',
        clientNom: 'DIOP Amadou', // CLI001, DIOP [2]
        produitId: 'P001',
        produitNom: 'Crédit Agricole Saisonnier', // P001 [2]
        montantDemande: 1000000,
        dureeMois: 12,
        periodiciteId: 1,
        periodiciteNom: 'Mensuelle',
        objetCredit: 'Achat de matériel',
        dateSoumission: new Date('2024-06-24'),
        dateFinInstruction: new Date('2024-06-26'),
        statutFinalId: 3,
        statutFinalNom: 'Approuvée', // 3: Approuvée [2]
        motifRefus: undefined,
        agentInstructeurId: 201,
        agentInstructeurNom: 'Agent SARR'
      },
      {
        id: 'DR002',
        clientId: 'CLI005',
        clientNom: 'AgriPro Senegal SARL', // CLI005 [2]
        produitId: 'P002',
        produitNom: 'Crédit Équipement', // P002 [2]
        montantDemande: 8000000,
        dureeMois: 48,
        periodiciteId: 1,
        periodiciteNom: 'Mensuelle',
        objetCredit: 'Extension de la flotte',
        dateSoumission: new Date('2024-06-25'),
        dateFinInstruction: new Date('2024-06-25'),
        statutFinalId: 4,
        statutFinalNom: 'Refusée', // 4: Refusée [2]
        motifRefus: 'Capacité de remboursement insuffisante (EV 002)',
        agentInstructeurId: 205,
        agentInstructeurNom: 'Agent NDIAYE'
      },
      {
        id: 'DR003',
        clientId: 'CLI003',
        clientNom: 'BITEGHE Fatou',
        produitId: 'P003',
        produitNom: 'Crédit Éducation', // P003 [2]
        montantDemande: 50000,
        dureeMois: 6,
        periodiciteId: 2,
        periodiciteNom: 'Hebdomadaire',
        objetCredit: 'Frais de scolarité',
        dateSoumission: new Date('2024-06-27'),
        dateFinInstruction: undefined,
        statutFinalId: 1,
        statutFinalNom: 'Soumise', // 1: Soumise [2]
        motifRefus: undefined,
        agentInstructeurId: 201,
        agentInstructeurNom: 'Agent SARR'
      },
    ];
  }

  suivieGarantie(id:any) {
    localStorage.setItem('idGarantie',id);
            this.router.navigateByUrl('admin/octroi-credit/garanties-pret');
  }

  suivieGarantie1(id:any) {
    localStorage.setItem('idGarantie',id);
    this.router.navigateByUrl( 'admin/octroi-credit/evaluation-financiere',);
  }
}
