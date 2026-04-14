import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";
import {
  FormActionRecouvrementComponent
} from "@/app/admin/suivi-recouvrement/action-recouvrement/form-action-recouvrement/form-action-recouvrement.component";

export interface ActionRecouvrement {
  AcrId: string;
  CptId: string;
  NivRecId: number;
  AcrDateAction: Date;
  AcrType: 'SMS' | 'APPEL' | 'EMAIL' | 'VISITE_TERRAIN' | 'RELANCE_AUTOMATIQUE' | 'LETTRE_MISE_EN_DEMEURE' | 'AUTRE';
  AcrStatut: 'REUSSI' | 'ECHEC' | 'TENTATIVE' | 'EN_COURS';
  AcrDescription: string;
  AcrGeolocalisation?: string;
  AcrAgentId: number;
  PpaId?: string;
  AcrMontantRecupere?: number;
  AcrProchaineAction?: string;
  AcrDateCreation: Date;
  AcrCreateurId: number;
}
@Component({
  selector: 'app-list-action-recouvrement',
  standalone:true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,
  ],
  templateUrl: './list-action-recouvrement.component.html',
  styleUrl: './list-action-recouvrement.component.scss'
})
export class ListActionRecouvrementComponent {

  private readonly modalService = inject(NgbModal);

  actionList: ActionRecouvrement[] = this.getMockActions();

  getNiveauBadgeClass(niveau: number): string {
    const classes: { [key: number]: string } = {
      1: 'bg-success',    // Niveau 1 - Rappel amiable
      2: 'bg-warning',    // Niveau 2 - Relance ferme
      3: 'bg-danger',     // Niveau 3 - Mise en demeure
      4: 'bg-dark'        // Niveau 4 - Contentieux
    };
    return classes[niveau] || 'bg-secondary';
  }

  getStatutBadgeClass(statut: string): string {
    const classes = {
      'REUSSI': 'bg-success',
      'ECHEC': 'bg-danger',
      'TENTATIVE': 'bg-warning',
      'EN_COURS': 'bg-info'
    };
    return classes[statut as keyof typeof classes] || 'bg-secondary';
  }

  getStatutText(statut: string): string {
    const texts = {
      'REUSSI': 'Réussi',
      'ECHEC': 'Échec',
      'TENTATIVE': 'Tentative',
      'EN_COURS': 'En cours'
    };
    return texts[statut as keyof typeof texts] || statut;
  }

  getTypeText(type: string): string {
    const texts = {
      'SMS': 'SMS',
      'APPEL': 'Appel',
      'EMAIL': 'Email',
      'VISITE_TERRAIN': 'Visite terrain',
      'RELANCE_AUTOMATIQUE': 'Relance auto',
      'LETTRE_MISE_EN_DEMEURE': 'Lettre',
      'AUTRE': 'Autre'
    };
    return texts[type as keyof typeof texts] || type;
  }

  openAddActionModal(): void {
    const modalRef = this.modalService.open(FormActionRecouvrementComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle action de recouvrement ajoutée', result);
        this.actionList = [...this.actionList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditActionModal(action: ActionRecouvrement): void {
    const modalRef = this.modalService.open(FormActionRecouvrementComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.actionData = { ...action };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Action de recouvrement mise à jour', result);
        const index = this.actionList.findIndex(a => a.AcrId === result.AcrId);
        if (index !== -1) {
          this.actionList[index] = result;
          this.actionList = [...this.actionList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteAction(action: ActionRecouvrement): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette action de recouvrement ?`)) {
      this.actionList = this.actionList.filter(a => a.AcrId !== action.AcrId);
      console.log('Action de recouvrement supprimée:', action);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des actions de recouvrement en cours...');
  }

  viewActionDetails(action: ActionRecouvrement): void {
    console.log('Détails de l\'action de recouvrement:', action);
  }

  private getMockActions(): ActionRecouvrement[] {
    return [
      {
        AcrId: '1',
        CptId: 'CPT001',
        NivRecId: 1,
        AcrDateAction: new Date('2023-01-15T10:30:00'),
        AcrType: 'SMS',
        AcrStatut: 'REUSSI',
        AcrDescription: 'Envoi d\'un SMS de rappel pour échéance impayée',
        AcrAgentId: 1,
        AcrMontantRecupere: 1500.00,
        AcrProchaineAction: 'Suivi dans 7 jours',
        AcrDateCreation: new Date('2023-01-15T09:00:00'),
        AcrCreateurId: 1
      },
      {
        AcrId: '2',
        CptId: 'CPT002',
        NivRecId: 3,
        AcrDateAction: new Date('2023-02-20T14:45:00'),
        AcrType: 'VISITE_TERRAIN',
        AcrStatut: 'TENTATIVE',
        AcrDescription: 'Visite au domicile du client - personne absente',
        AcrGeolocalisation: '48.8566,2.3522',
        AcrAgentId: 2,
        AcrProchaineAction: 'Nouvelle visite programmée',
        AcrDateCreation: new Date('2023-02-20T08:00:00'),
        AcrCreateurId: 2
      },
      {
        AcrId: '3',
        CptId: 'CPT003',
        NivRecId: 2,
        AcrDateAction: new Date('2023-03-10T09:15:00'),
        AcrType: 'APPEL',
        AcrStatut: 'EN_COURS',
        AcrDescription: 'Appel téléphonique - client demande un délai supplémentaire',
        AcrAgentId: 3,
        PpaId: 'PPA001',
        AcrDateCreation: new Date('2023-03-10T08:30:00'),
        AcrCreateurId: 3
      }
    ];
  }

}
