import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";
import {
  FormEcheancierComponent
} from "@/app/admin/suivi-recouvrement/echeancier/form-echeancier/form-echeancier.component";

export interface EcheancierRemboursement {
  EchId: string;
  CreId: string;
  EchNumero: number;
  EchDatePrevue: Date;
  EchMontantTotal: number;
  EchMontantCapital: number;
  EchMontantInterets: number;
  EchMontantFrais?: number;
  EchStatut: 'A_VENIR' | 'PAYEE' | 'PARTIELLEMENT_PAYEE' | 'EN_RETARD' | 'ANNULLEE';
  EchDatePaiementEffectif?: Date;
  EchMontantPaye?: number;
  EchPenalites?: number;
  EchPisteAudit?: string;
}
@Component({
  selector: 'app-list-echeancier',
  standalone:true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,
  ],
  templateUrl: './list-echeancier.component.html',
  styleUrl: './list-echeancier.component.scss'
})
export class ListEcheancierComponent {
  private readonly modalService = inject(NgbModal);

  echeanceList: EcheancierRemboursement[] = this.getMockEcheances();

  getStatutBadgeClass(statut: string): string {
    const classes = {
      'A_VENIR': 'bg-secondary',
      'PAYEE': 'bg-success',
      'PARTIELLEMENT_PAYEE': 'bg-info',
      'EN_RETARD': 'bg-danger',
      'ANNULLEE': 'bg-warning'
    };
    return classes[statut as keyof typeof classes] || 'bg-secondary';
  }

  getStatutText(statut: string): string {
    const texts = {
      'A_VENIR': 'À venir',
      'PAYEE': 'Payée',
      'PARTIELLEMENT_PAYEE': 'Partiellement payée',
      'EN_RETARD': 'En retard',
      'ANNULLEE': 'Annulée'
    };
    return texts[statut as keyof typeof texts] || statut;
  }

  openAddEcheanceModal(): void {
    const modalRef = this.modalService.open(FormEcheancierComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle échéance ajoutée', result);
        this.echeanceList = [...this.echeanceList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditEcheanceModal(echeance: EcheancierRemboursement): void {
    const modalRef = this.modalService.open(FormEcheancierComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.echeanceData = { ...echeance };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Échéance mise à jour', result);
        const index = this.echeanceList.findIndex(e => e.EchId === result.EchId);
        if (index !== -1) {
          this.echeanceList[index] = result;
          this.echeanceList = [...this.echeanceList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteEcheance(echeance: EcheancierRemboursement): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette échéance ?`)) {
      this.echeanceList = this.echeanceList.filter(e => e.EchId !== echeance.EchId);
      console.log('Échéance supprimée:', echeance);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des échéances en cours...');
  }

  viewEcheanceDetails(echeance: EcheancierRemboursement): void {
    console.log('Détails de l\'échéance:', echeance);
  }

  private getMockEcheances(): EcheancierRemboursement[] {
    return [
      {
        EchId: '1',
        CreId: 'CRE001',
        EchNumero: 1,
        EchDatePrevue: new Date('2023-01-15'),
        EchMontantTotal: 1500.00,
        EchMontantCapital: 1200.00,
        EchMontantInterets: 300.00,
        EchStatut: 'PAYEE',
        EchDatePaiementEffectif: new Date('2023-01-15'),
        EchMontantPaye: 1500.00
      },
      {
        EchId: '2',
        CreId: 'CRE001',
        EchNumero: 2,
        EchDatePrevue: new Date('2023-02-15'),
        EchMontantTotal: 1500.00,
        EchMontantCapital: 1250.00,
        EchMontantInterets: 250.00,
        EchStatut: 'A_VENIR'
      },
      {
        EchId: '3',
        CreId: 'CRE002',
        EchNumero: 1,
        EchDatePrevue: new Date('2023-01-20'),
        EchMontantTotal: 2000.00,
        EchMontantCapital: 1600.00,
        EchMontantInterets: 400.00,
        EchStatut: 'EN_RETARD',
        EchPenalites: 50.00
      }
    ];
  }

}
