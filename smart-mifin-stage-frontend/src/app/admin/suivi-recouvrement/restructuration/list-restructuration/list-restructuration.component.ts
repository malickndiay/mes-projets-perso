import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";

export interface RestructurationCredit {
  RctId: string;
  CptId: string;
  PrdIdOrigine: string;
  TypRctId: number;
  RctDateAccord: Date;
  RctDureeSuppl?: number;
  RctTauxModifie?: number;
  RctNouvelEcheancier?: string;
  RctStatut: 'APPROUVE' | 'EN_COURS' | 'ANNULE' | 'TERMINE';
  DcrIdNouvelleDemande?: string;
  RctMotif?: string;
  RctConditions?: string;
  RctAgentResponsable: number;
  RctDateCreation: Date;
}

import {
  FormeRestructurationComponent
} from "@/app/admin/suivi-recouvrement/restructuration/forme-restructuration/forme-restructuration.component";

@Component({
  selector: 'app-list-restructuration',
  standalone:true,
  imports: [  CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,
  ],
  templateUrl: './list-restructuration.component.html',
  styleUrl: './list-restructuration.component.scss'
})
export class ListRestructurationComponent {
  private readonly modalService = inject(NgbModal);

  restructurationList: RestructurationCredit[] = this.getMockRestructurations();

  getStatutBadgeClass(statut: string): string {
    const classes = {
      'APPROUVE': 'bg-success',
      'EN_COURS': 'bg-info',
      'ANNULE': 'bg-danger',
      'TERMINE': 'bg-secondary'
    };
    return classes[statut as keyof typeof classes] || 'bg-secondary';
  }

  getStatutText(statut: string): string {
    const texts = {
      'APPROUVE': 'Approuvé',
      'EN_COURS': 'En cours',
      'ANNULE': 'Annulé',
      'TERMINE': 'Terminé'
    };
    return texts[statut as keyof typeof texts] || statut;
  }

  getTypeText(typeId: number): string {
    const texts: { [key: number]: string } = {
      1: 'Report échéances',
      2: 'Allongement durée',
      3: 'Modification taux',
      4: 'Régularisation'
    };
    return texts[typeId] || `Type ${typeId}`;
  }

  openAddRestructurationModal(): void {
    const modalRef = this.modalService.open(FormeRestructurationComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle restructuration ajoutée', result);
        this.restructurationList = [...this.restructurationList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditRestructurationModal(restructuration: RestructurationCredit): void {
    const modalRef = this.modalService.open(FormeRestructurationComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.restructurationData = { ...restructuration };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Restructuration mise à jour', result);
        const index = this.restructurationList.findIndex(r => r.RctId === result.RctId);
        if (index !== -1) {
          this.restructurationList[index] = result;
          this.restructurationList = [...this.restructurationList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteRestructuration(restructuration: RestructurationCredit): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette restructuration de crédit ?`)) {
      this.restructurationList = this.restructurationList.filter(r => r.RctId !== restructuration.RctId);
      console.log('Restructuration de crédit supprimée:', restructuration);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des restructurations de crédit en cours...');
  }

  viewRestructurationDetails(restructuration: RestructurationCredit): void {
    console.log('Détails de la restructuration:', restructuration);
  }

  private getMockRestructurations(): RestructurationCredit[] {
    return [
      {
        RctId: 'RCT001',
        CptId: 'CPT001',
        PrdIdOrigine: 'PRD001',
        TypRctId: 2,
        RctDateAccord: new Date('2023-05-15'),
        RctDureeSuppl: 12,
        RctTauxModifie: 3.5,
        RctNouvelEcheancier: 'ECH-NEW-001',
        RctStatut: 'APPROUVE',
        RctMotif: 'Difficultés financières temporaires du client',
        RctConditions: 'Paiement des intérêts courus maintenu',
        RctAgentResponsable: 1,
        RctDateCreation: new Date('2023-05-10T09:00:00')
      },
      {
        RctId: 'RCT002',
        CptId: 'CPT002',
        PrdIdOrigine: 'PRD002',
        TypRctId: 1,
        RctDateAccord: new Date('2023-06-20'),
        RctStatut: 'EN_COURS',
        RctMotif: 'Demande client pour alignement taux marché',
        RctAgentResponsable: 2,
        RctDateCreation: new Date('2023-06-15T14:30:00')
      },
      {
        RctId: 'RCT003',
        CptId: 'CPT003',
        PrdIdOrigine: 'PRD001',
        TypRctId: 3,
        RctDateAccord: new Date('2023-04-10'),
        RctTauxModifie: 2.9,
        RctStatut: 'TERMINE',
        DcrIdNouvelleDemande: 'DCR001',
        RctAgentResponsable: 3,
        RctDateCreation: new Date('2023-04-05T11:15:00')
      }
    ];
  }

}
