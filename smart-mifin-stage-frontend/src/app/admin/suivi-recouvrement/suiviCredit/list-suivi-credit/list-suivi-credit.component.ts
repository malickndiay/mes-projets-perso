import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";
import {
  FormSuiviCreditComponent
} from "@/app/admin/suivi-recouvrement/suiviCredit/form-suivi-credit/form-suivi-credit.component";

export interface SuiviCreditMens {
  ScmId: string;
  CptId: string;
  ScmDateSuivi: Date;
  ScmSoldeDu: number;
  ScmImpayePrincipal: number;
  ScmImpayeInteret: number;
  ScmJoursRetard: number;
  ClrId: number;
  ScmStatutContentieux: boolean;
  ScmDateDernierPaiement?: Date;
  ScmTauxCouvertureGarantie?: number;
  ProvId?: string;
}
@Component({
  selector: 'app-list-suivi-credit',
  standalone:true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,
  ],
  templateUrl: './list-suivi-credit.component.html',
  styleUrl: './list-suivi-credit.component.scss'
})
export class ListSuiviCreditComponent {
  private readonly modalService = inject(NgbModal);

  suiviList: SuiviCreditMens[] = this.getMockSuivis();

  getRetardBadgeClass(joursRetard: number): string {
    if (joursRetard === 0) return 'bg-success';
    if (joursRetard <= 30) return 'bg-warning';
    if (joursRetard <= 90) return 'bg-danger';
    return 'bg-dark';
  }

  getClassificationBadgeClass(clrId: number): string {
    const classes: { [key: number]: string } = {
      1: 'bg-success',    // Standard
      2: 'bg-warning',    // Sous surveillance
      3: 'bg-danger',     // Douteux
      4: 'bg-dark'        // Perte
    };
    return classes[clrId] || 'bg-secondary';
  }

  getClassificationText(clrId: number): string {
    const texts: { [key: number]: string } = {
      1: 'Standard',
      2: 'Sous surveillance',
      3: 'Douteux',
      4: 'Perte'
    };
    return texts[clrId] || 'Non classé';
  }

  openAddSuiviModal(): void {
    const modalRef = this.modalService.open(FormSuiviCreditComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau suivi de crédit ajouté', result);
        this.suiviList = [...this.suiviList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditSuiviModal(suivi: SuiviCreditMens): void {
    const modalRef = this.modalService.open(FormSuiviCreditComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.suiviData = { ...suivi };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Suivi de crédit mis à jour', result);
        const index = this.suiviList.findIndex(s => s.ScmId === result.ScmId);
        if (index !== -1) {
          this.suiviList[index] = result;
          this.suiviList = [...this.suiviList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteSuivi(suivi: SuiviCreditMens): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ce suivi de crédit ?`)) {
      this.suiviList = this.suiviList.filter(s => s.ScmId !== suivi.ScmId);
      console.log('Suivi de crédit supprimé:', suivi);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des suivis de crédit en cours...');
  }

  viewSuiviDetails(suivi: SuiviCreditMens): void {
    console.log('Détails du suivi de crédit:', suivi);
  }

  private getMockSuivis(): SuiviCreditMens[] {
    return [
      {
        ScmId: '1',
        CptId: 'CPT001',
        ScmDateSuivi: new Date('2023-01-31'),
        ScmSoldeDu: 15000.00,
        ScmImpayePrincipal: 0.00,
        ScmImpayeInteret: 0.00,
        ScmJoursRetard: 0,
        ClrId: 1,
        ScmStatutContentieux: false,
        ScmDateDernierPaiement: new Date('2023-01-15'),
        ScmTauxCouvertureGarantie: 1.2
      },
      {
        ScmId: '2',
        CptId: 'CPT002',
        ScmDateSuivi: new Date('2023-01-31'),
        ScmSoldeDu: 25000.00,
        ScmImpayePrincipal: 1500.00,
        ScmImpayeInteret: 300.00,
        ScmJoursRetard: 45,
        ClrId: 3,
        ScmStatutContentieux: true,
        ScmDateDernierPaiement: new Date('2022-12-10'),
        ScmTauxCouvertureGarantie: 0.8
      },
      {
        ScmId: '3',
        CptId: 'CPT003',
        ScmDateSuivi: new Date('2023-01-31'),
        ScmSoldeDu: 18000.00,
        ScmImpayePrincipal: 500.00,
        ScmImpayeInteret: 100.00,
        ScmJoursRetard: 15,
        ClrId: 2,
        ScmStatutContentieux: false,
        ScmDateDernierPaiement: new Date('2023-01-20'),
        ScmTauxCouvertureGarantie: 1.1
      }
    ];
  }

}
