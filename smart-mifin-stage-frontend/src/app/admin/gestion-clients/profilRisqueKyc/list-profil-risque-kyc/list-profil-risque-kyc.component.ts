import {Component, inject, QueryList, ViewChildren} from '@angular/core';
import {NgbDropdownModule, NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {Observable} from "rxjs";
import {NgbdSortableHeader, SortEvent} from "@core/directive/sortable.directive";
import {TableService} from "@core/service/table.service";
import {
  FormProfilRisqueKycComponent
} from "@/app/admin/gestion-clients/profilRisqueKyc/form-profil-risque-kyc/form-profil-risque-kyc.component";
import {AsyncPipe, CommonModule, DatePipe, NgClass} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {TableHeaderComponent} from "@component/table/table-header/table-header.component";
import {TableFooterComponent} from "@component/table/table-footer/table-footer.component";
// profil-risque-kyc.model.ts
export interface ProfilRisqueKyc {
  PrfRisqueId: string;
  CliId: string;
  SttKycId: number;
  PrfScoreRisque: number;
  PrfCategorieRisque: 'FAIBLE' | 'MOYEN' | 'ELEVE';
  PrfDateEvaluation: Date;
  PrfProchaineRevue: Date;
  PrfMotifNonConformite?: string;
  PrfFiltrageSanctions: boolean;
  PrfMesuresRenforcees: boolean;
}

@Component({
  selector: 'app-list-profil-risque-kyc',
  standalone:true,
  imports: [

    AsyncPipe,
    CommonModule,
    DatePipe,
    FormsModule,
    NgClass, // ✅ Ajouté pour [ngClass]
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-profil-risque-kyc.component.html',
  styleUrl: './list-profil-risque-kyc.component.scss'
})
export class ListProfilRisqueKycComponent {

  private readonly modalService = inject(NgbModal);

  profils$: Observable<ProfilRisqueKyc[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<ProfilRisqueKyc>>;

  constructor(public tableService: TableService<ProfilRisqueKyc>) {
    this.profils$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockProfils(), 10);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach(header => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof ProfilRisqueKyc;
    this.tableService.sortDirection = direction;
  }

  getCategorieBadgeClass(categorie: string): string {
    const classes = {
      'FAIBLE': 'bg-success',
      'MOYEN': 'bg-warning',
      'ELEVE': 'bg-danger'
    };
    return classes[categorie as keyof typeof classes] || 'bg-secondary';
  }

  getBooleanBadgeClass(value: boolean): string {
    return value ? 'bg-danger' : 'bg-success';
  }

  getBooleanText(value: boolean): string {
    return value ? 'Oui' : 'Non';
  }

  openAddProfilModal(): void {
    const modalRef = this.modalService.open(FormProfilRisqueKycComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau profil de risque KYC ajouté', result);
      }
    });
  }

  openEditProfilModal(profil: ProfilRisqueKyc): void {
    const modalRef = this.modalService.open(FormProfilRisqueKycComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.profilData = { ...profil };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Profil de risque KYC mis à jour', result);
      }
    });
  }

  deleteProfil(profil: ProfilRisqueKyc): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ce profil de risque KYC ?`)) {
      console.log('Profil de risque KYC supprimé:', profil);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des profils de risque KYC en cours...');
  }

  viewProfilDetails(profil: ProfilRisqueKyc): void {
    console.log('Détails du profil de risque KYC:', profil);
  }

  private getMockProfils(): ProfilRisqueKyc[] {
    return [
      {
        PrfRisqueId: '1',
        CliId: 'CLI001',
        SttKycId: 1,
        PrfScoreRisque: 2.5,
        PrfCategorieRisque: 'FAIBLE',
        PrfDateEvaluation: new Date('2023-01-15'),
        PrfProchaineRevue: new Date('2024-01-15'),
        PrfMotifNonConformite: '',
        PrfFiltrageSanctions: false,
        PrfMesuresRenforcees: false
      },
      {
        PrfRisqueId: '2',
        CliId: 'CLI002',
        SttKycId: 2,
        PrfScoreRisque: 7.5,
        PrfCategorieRisque: 'ELEVE',
        PrfDateEvaluation: new Date('2023-02-20'),
        PrfProchaineRevue: new Date('2023-08-20'),
        PrfMotifNonConformite: 'Client basé dans une zone à risque',
        PrfFiltrageSanctions: true,
        PrfMesuresRenforcees: true
      }
    ];
  }

}
