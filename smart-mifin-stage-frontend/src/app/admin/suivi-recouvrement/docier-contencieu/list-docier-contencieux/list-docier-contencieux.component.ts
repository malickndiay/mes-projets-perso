import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";
import {
  FormDocierContencieuxComponent
} from "@/app/admin/suivi-recouvrement/docier-contencieu/form-docier-contencieux/form-docier-contencieux.component";

export interface DossierContentieux {
  DcoId: string;
  CptId: string;
  DcoDateOuverture: Date;
  DcoStatut: 'PROCEDURE_JUDICIAIRE_EN_COURS' | 'JUGEMENT_OBTENU' | 'TENTATIVE_SAISIE' | 'CLOTURE';
  DcoAvocatHuissier?: string;
  DcoReferenceJugement?: string;
  DcoCoutLegal?: number;
  DcoDateCloture?: Date;
  DcoMotifCloture?: 'PAIEMENT_INTEGRAL' | 'RADIATION_ABANDON_CREANCE' | 'REALISATION_GARANTIE' | 'AUTRE';
  DcoDocumentReference?: string;
  DcoAgentResponsable: number;
}
@Component({
  selector: 'app-list-docier-contencieux',
  imports: [
      CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,
  ],
  templateUrl: './list-docier-contencieux.component.html',
  styleUrl: './list-docier-contencieux.component.scss'
})
export class ListDocierContencieuxComponent {
  private readonly modalService = inject(NgbModal);

  dossierList: DossierContentieux[] = this.getMockDossiers();

  getStatutBadgeClass(statut: string): string {
    const classes = {
      'PROCEDURE_JUDICIAIRE_EN_COURS': 'bg-warning',
      'JUGEMENT_OBTENU': 'bg-info',
      'TENTATIVE_SAISIE': 'bg-danger',
      'CLOTURE': 'bg-success'
    };
    return classes[statut as keyof typeof classes] || 'bg-secondary';
  }

  getStatutText(statut: string): string {
    const texts = {
      'PROCEDURE_JUDICIAIRE_EN_COURS': 'Procédure en cours',
      'JUGEMENT_OBTENU': 'Jugement obtenu',
      'TENTATIVE_SAISIE': 'Tentative saisie',
      'CLOTURE': 'Clôturé'
    };
    return texts[statut as keyof typeof texts] || statut;
  }

  getMotifClotureText(motif: string): string {
    const texts = {
      'PAIEMENT_INTEGRAL': 'Paiement intégral',
      'RADIATION_ABANDON_CREANCE': 'Radiation/Abandon',
      'REALISATION_GARANTIE': 'Réalisation garantie',
      'AUTRE': 'Autre'
    };
    return texts[motif as keyof typeof texts] || motif;
  }

  openAddDossierModal(): void {
    const modalRef = this.modalService.open(FormDocierContencieuxComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau dossier contentieux ajouté', result);
        this.dossierList = [...this.dossierList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditDossierModal(dossier: DossierContentieux): void {
    const modalRef = this.modalService.open(FormDocierContencieuxComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.dossierData = { ...dossier };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Dossier contentieux mis à jour', result);
        const index = this.dossierList.findIndex(d => d.DcoId === result.DcoId);
        if (index !== -1) {
          this.dossierList[index] = result;
          this.dossierList = [...this.dossierList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteDossier(dossier: DossierContentieux): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ce dossier contentieux ?`)) {
      this.dossierList = this.dossierList.filter(d => d.DcoId !== dossier.DcoId);
      console.log('Dossier contentieux supprimé:', dossier);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des dossiers contentieux en cours...');
  }

  viewDossierDetails(dossier: DossierContentieux): void {
    console.log('Détails du dossier contentieux:', dossier);
    // Ici vous pourriez ouvrir un modal de détails plus complet
    alert(`Détails du dossier:
Compte: ${dossier.CptId}
Statut: ${this.getStatutText(dossier.DcoStatut)}
Avocat/Huissier: ${dossier.DcoAvocatHuissier || 'Non spécifié'}
Référence: ${dossier.DcoReferenceJugement || 'Non spécifié'}
Frais juridiques: ${dossier.DcoCoutLegal ? dossier.DcoCoutLegal + ' €' : 'Non spécifié'}`);
  }

  private getMockDossiers(): DossierContentieux[] {
    return [
      {
        DcoId: 'DCO001',
        CptId: 'CPT001',
        DcoDateOuverture: new Date('2023-03-15'),
        DcoStatut: 'PROCEDURE_JUDICIAIRE_EN_COURS',
        DcoAvocatHuissier: 'Cabinet Dupont & Associés',
        DcoReferenceJugement: 'RG-2023-001',
        DcoCoutLegal: 2500.00,
        DcoAgentResponsable: 1
      },
      {
        DcoId: 'DCO002',
        CptId: 'CPT002',
        DcoDateOuverture: new Date('2023-02-10'),
        DcoStatut: 'JUGEMENT_OBTENU',
        DcoAvocatHuissier: 'Maître Martin',
        DcoReferenceJugement: 'JUG-2023-045',
        DcoCoutLegal: 1800.50,
        DcoAgentResponsable: 2
      },
      {
        DcoId: 'DCO003',
        CptId: 'CPT003',
        DcoDateOuverture: new Date('2023-01-20'),
        DcoStatut: 'CLOTURE',
        DcoAvocatHuissier: 'Huissier de Justice Leblanc',
        DcoReferenceJugement: 'SAI-2023-012',
        DcoCoutLegal: 3200.75,
        DcoDateCloture: new Date('2023-05-15'),
        DcoMotifCloture: 'PAIEMENT_INTEGRAL',
        DcoAgentResponsable: 3
      }
    ];
  }

}
