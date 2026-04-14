import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";
import {
  FormPromessePaiementComponent
} from "@/app/admin/suivi-recouvrement/promessePaiement/form-promesse-paiement/form-promesse-paiement.component";

export interface PromessePaiement {
  PpaId: string;
  CptId: string;
  PpaDateEngagement: Date;
  PpaDatePrevue: Date;
  PpaMontantPromis: number;
  PpaStatut: 'EN_ATTENTE' | 'TENUE' | 'ROMPUE' | 'ANNULEE';
  PpaDateRealisation?: Date;
  PpaMontantEffectif?: number;
  PpaAgentId: number;
  PpaModePaiement?: 'ESPECES' | 'MOBILE_MONEY' | 'VIREMENT' | 'PRELEVEMENT' | 'AUTRE';
  PpaCommentaires?: string;
  AcrId?: string;
  PpaDateCreation: Date;
  PpaAlerteJoursAvant?: number;
}

@Component({
  selector: 'app-list-promesse-paiement',
  standalone:true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,
  ],
  templateUrl: './list-promesse-paiement.component.html',
  styleUrl: './list-promesse-paiement.component.scss'
})
export class ListPromessePaiementComponent {
  private readonly modalService = inject(NgbModal);

  promesseList: PromessePaiement[] = this.getMockPromesses();

  getStatutBadgeClass(statut: string): string {
    const classes = {
      'EN_ATTENTE': 'bg-warning',
      'TENUE': 'bg-success',
      'ROMPUE': 'bg-danger',
      'ANNULEE': 'bg-secondary'
    };
    return classes[statut as keyof typeof classes] || 'bg-secondary';
  }

  getStatutText(statut: string): string {
    const texts = {
      'EN_ATTENTE': 'En attente',
      'TENUE': 'Tenue',
      'ROMPUE': 'Rompu',
      'ANNULEE': 'Annulée'
    };
    return texts[statut as keyof typeof texts] || statut;
  }

  getModePaiementText(mode: string | undefined): string {
    const texts = {
      'ESPECES': 'Espèces',
      'MOBILE_MONEY': 'Mobile Money',
      'VIREMENT': 'Virement',
      'PRELEVEMENT': 'Prélèvement',
      'AUTRE': 'Autre'
    };
    return texts[mode as keyof typeof texts] || mode || 'Non spécifié';
  }

  isPromesseEnRetard(promesse: PromessePaiement): boolean {
    if (promesse.PpaStatut !== 'EN_ATTENTE') return false;
    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);
    const datePrevue = new Date(promesse.PpaDatePrevue);
    datePrevue.setHours(0, 0, 0, 0);
    return datePrevue < aujourdHui;
  }

  getPromessesEnAttente(): PromessePaiement[] {
    return this.promesseList.filter(p => p.PpaStatut === 'EN_ATTENTE');
  }

  getPromessesEnRetard(): PromessePaiement[] {
    return this.getPromessesEnAttente().filter(p => this.isPromesseEnRetard(p));
  }

  openAddPromesseModal(): void {
    const modalRef = this.modalService.open(FormPromessePaiementComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle promesse de paiement ajoutée', result);
        this.promesseList = [...this.promesseList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditPromesseModal(promesse: PromessePaiement): void {
    const modalRef = this.modalService.open(FormPromessePaiementComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.promesseData = { ...promesse };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Promesse de paiement mise à jour', result);
        const index = this.promesseList.findIndex(p => p.PpaId === result.PpaId);
        if (index !== -1) {
          this.promesseList[index] = result;
          this.promesseList = [...this.promesseList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  marquerCommeTenue(promesse: PromessePaiement): void {
    if (confirm(`Marquer cette promesse comme tenue ?`)) {
      const updatedPromesse = {
        ...promesse,
        PpaStatut: 'TENUE' as const,
        PpaDateRealisation: new Date(),
        PpaMontantEffectif: promesse.PpaMontantPromis
      };

      const index = this.promesseList.findIndex(p => p.PpaId === promesse.PpaId);
      if (index !== -1) {
        this.promesseList[index] = updatedPromesse;
        this.promesseList = [...this.promesseList];
        console.log('Promesse marquée comme tenue:', updatedPromesse);
      }
    }
  }

  deletePromesse(promesse: PromessePaiement): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette promesse de paiement ?`)) {
      this.promesseList = this.promesseList.filter(p => p.PpaId !== promesse.PpaId);
      console.log('Promesse de paiement supprimée:', promesse);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des promesses de paiement en cours...');
  }

  viewPromesseDetails(promesse: PromessePaiement): void {
    console.log('Détails de la promesse de paiement:', promesse);

    const details = `Détails de la promesse:
Compte: ${promesse.CptId}
Date engagement: ${promesse.PpaDateEngagement.toLocaleString()}
Date prévue: ${promesse.PpaDatePrevue.toLocaleDateString()}
Montant promis: ${promesse.PpaMontantPromis} €
Statut: ${this.getStatutText(promesse.PpaStatut)}
Mode paiement: ${this.getModePaiementText(promesse.PpaModePaiement)}
Agent: ${promesse.PpaAgentId}
${promesse.PpaDateRealisation ? `Date réalisation: ${promesse.PpaDateRealisation.toLocaleString()}` : ''}
${promesse.PpaMontantEffectif ? `Montant effectif: ${promesse.PpaMontantEffectif} €` : ''}
${promesse.PpaCommentaires ? `Commentaires: ${promesse.PpaCommentaires}` : ''}`;

    alert(details);
  }

  private getMockPromesses(): PromessePaiement[] {
    return [
      {
        PpaId: 'PPA001',
        CptId: 'CPT001',
        PpaDateEngagement: new Date('2023-06-15T10:30:00'),
        PpaDatePrevue: new Date('2023-06-22'),
        PpaMontantPromis: 1500.00,
        PpaStatut: 'EN_ATTENTE',
        PpaAgentId: 1,
        PpaModePaiement: 'MOBILE_MONEY',
        PpaCommentaires: 'Client s\'engage à payer via Mobile Money',
        PpaDateCreation: new Date('2023-06-15T10:30:00'),
        PpaAlerteJoursAvant: 2
      },
      {
        PpaId: 'PPA002',
        CptId: 'CPT002',
        PpaDateEngagement: new Date('2023-06-10T14:15:00'),
        PpaDatePrevue: new Date('2023-06-20'),
        PpaMontantPromis: 2500.00,
        PpaStatut: 'TENUE',
        PpaDateRealisation: new Date('2023-06-20T09:45:00'),
        PpaMontantEffectif: 2500.00,
        PpaAgentId: 2,
        PpaModePaiement: 'VIREMENT',
        PpaDateCreation: new Date('2023-06-10T14:15:00')
      },
      {
        PpaId: 'PPA003',
        CptId: 'CPT003',
        PpaDateEngagement: new Date('2023-05-28T16:20:00'),
        PpaDatePrevue: new Date('2023-06-05'),
        PpaMontantPromis: 1800.00,
        PpaStatut: 'ROMPUE',
        PpaAgentId: 3,
        PpaCommentaires: 'Client n\'a pas respecté son engagement',
        PpaDateCreation: new Date('2023-05-28T16:20:00'),
        PpaAlerteJoursAvant: 1
      }
    ];
  }

}
