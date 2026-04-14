import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";
import {
  FormRealisationGarantieComponent
} from "@/app/admin/suivi-recouvrement/realisationGarantie/form-realisation-garantie/form-realisation-garantie.component";

export interface RealisationGarantie {
  RlgId: string;
  GptId: string;
  DcoId?: string;
  RlgDateLancement: Date;
  RlgValeurRecuperee?: number;
  RlgCoutsVente?: number;
  RlgDateFin?: Date;
  RlgStatut: 'EN_COURS_VENTE' | 'VENDU' | 'ECHEC_REALISATION' | 'ANNULE';
  RlgJustificatifVente?: string;
  RlgModeRealisation?: 'VENTE_PUBLIQUE' | 'VENTE_AMiable' | 'ADJUDICATION' | 'AUTRE';
  RlgCommentaires?: string;
  RlgAgentResponsable: number;
}

@Component({
  selector: 'app-list-realisation-garantie',
  standalone:true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,
  ],
  templateUrl: './list-realisation-garantie.component.html',
  styleUrl: './list-realisation-garantie.component.scss'
})
export class ListRealisationGarantieComponent {
  private readonly modalService = inject(NgbModal);

  realisationList: RealisationGarantie[] = this.getMockRealisations();

  getStatutBadgeClass(statut: string): string {
    const classes = {
      'EN_COURS_VENTE': 'bg-warning',
      'VENDU': 'bg-success',
      'ECHEC_REALISATION': 'bg-danger',
      'ANNULE': 'bg-secondary'
    };
    return classes[statut as keyof typeof classes] || 'bg-secondary';
  }

  getStatutText(statut: string): string {
    const texts = {
      'EN_COURS_VENTE': 'En cours de vente',
      'VENDU': 'Vendu',
      'ECHEC_REALISATION': 'Échec réalisation',
      'ANNULE': 'Annulé'
    };
    return texts[statut as keyof typeof texts] || statut;
  }

  // CORRECTION : Accepter string | undefined et gérer le cas undefined
  getModeRealisationText(mode: string | undefined): string {
    if (!mode) return '-';

    const texts = {
      'VENTE_PUBLIQUE': 'Vente publique',
      'VENTE_AMiable': 'Vente amiable',
      'ADJUDICATION': 'Adjudication',
      'AUTRE': 'Autre'
    };
    return texts[mode as keyof typeof texts] || mode;
  }

  openAddRealisationModal(): void {
    const modalRef = this.modalService.open(FormRealisationGarantieComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle réalisation de garantie ajoutée', result);
        this.realisationList = [...this.realisationList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditRealisationModal(realisation: RealisationGarantie): void {
    const modalRef = this.modalService.open(FormRealisationGarantieComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.realisationData = { ...realisation };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Réalisation de garantie mise à jour', result);
        const index = this.realisationList.findIndex(r => r.RlgId === result.RlgId);
        if (index !== -1) {
          this.realisationList[index] = result;
          this.realisationList = [...this.realisationList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteRealisation(realisation: RealisationGarantie): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette réalisation de garantie ?`)) {
      this.realisationList = this.realisationList.filter(r => r.RlgId !== realisation.RlgId);
      console.log('Réalisation de garantie supprimée:', realisation);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des réalisations de garantie en cours...');
  }

  viewRealisationDetails(realisation: RealisationGarantie): void {
    console.log('Détails de la réalisation de garantie:', realisation);
    const montantNet = realisation.RlgValeurRecuperee || 0;
    const frais = realisation.RlgCoutsVente || 0;
    const montantBrut = montantNet + frais;

    alert(`Détails de la réalisation:
Garantie: ${realisation.GptId}
Statut: ${this.getStatutText(realisation.RlgStatut)}
Mode: ${this.getModeRealisationText(realisation.RlgModeRealisation)}
Date lancement: ${realisation.RlgDateLancement.toLocaleDateString()}
Montant brut: ${montantBrut > 0 ? montantBrut + ' €' : 'Non spécifié'}
Frais: ${frais > 0 ? frais + ' €' : 'Non spécifié'}
Montant net: ${montantNet > 0 ? montantNet + ' €' : 'Non spécifié'}`);
  }

  private getMockRealisations(): RealisationGarantie[] {
    return [
      {
        RlgId: 'RLG001',
        GptId: 'GPT001',
        DcoId: 'DCO001',
        RlgDateLancement: new Date('2023-04-10'),
        RlgValeurRecuperee: 85000.00,
        RlgCoutsVente: 2500.00,
        RlgDateFin: new Date('2023-06-15'),
        RlgStatut: 'VENDU',
        RlgModeRealisation: 'VENTE_PUBLIQUE',
        RlgCommentaires: 'Vente aux enchères réalisée avec succès',
        RlgAgentResponsable: 1
      },
      {
        RlgId: 'RLG002',
        GptId: 'GPT002',
        DcoId: 'DCO002',
        RlgDateLancement: new Date('2023-05-20'),
        RlgStatut: 'EN_COURS_VENTE',
        RlgModeRealisation: 'VENTE_AMiable',
        RlgCommentaires: 'Négociation en cours avec acheteur potentiel',
        RlgAgentResponsable: 2
      },
      {
        RlgId: 'RLG003',
        GptId: 'GPT003',
        RlgDateLancement: new Date('2023-03-05'),
        RlgValeurRecuperee: 0,
        RlgCoutsVente: 500.00,
        RlgDateFin: new Date('2023-04-20'),
        RlgStatut: 'ECHEC_REALISATION',
        RlgModeRealisation: 'ADJUDICATION',
        RlgCommentaires: 'Aucun acquéreur lors de l\'adjudication',
        RlgAgentResponsable: 3
      }
    ];
  }
}
