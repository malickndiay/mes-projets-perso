import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass, CurrencyPipe } from "@angular/common";
import {
  FormeProvisionnementComponent
} from "@/app/admin/suivi-recouvrement/provisionnement/forme-provisionnement/forme-provisionnement.component";

export interface ProvisionCreance {
  PrcId: string;
  CptId: string;
  ClrId: number;
  PrcDateCalcul: Date;
  PrcBaseCalcul: number;
  PrcTauxApplique: number;
  PrcTauxReglementaireMin?: number;
  PrcMontantRequis: number;
  PrcMontantComptabilise?: number;
  PrcTypeMouvement: 'CREATION' | 'REPRISE' | 'AJUSTEMENT';
  EcrComptaId?: string;
  PrcJustification?: string;
  PrcAgentCalcul: number;
  PrcDateValidation?: Date;
}
@Component({
  selector: 'app-list-provisionnement',
  standalone:true,
  imports: [
      CommonModule,
    DatePipe,
    NgClass,
    CurrencyPipe,
    NgbDropdownModule,],
  templateUrl: './list-provisionnement.component.html',
  styleUrl: './list-provisionnement.component.scss'
})
export class ListProvisionnementComponent {
  private readonly modalService = inject(NgbModal);

  provisionList: ProvisionCreance[] = this.getMockProvisions();

  getCategorieBadgeClass(categorieId: number): string {
    const classes: { [key: number]: string } = {
      1: 'bg-success',    // Standard
      2: 'bg-warning',    // Surveillance spéciale
      3: 'bg-danger',     // Douteux
      4: 'bg-dark'        // Irrecouvrable
    };
    return classes[categorieId] || 'bg-secondary';
  }

  getCategorieText(categorieId: number): string {
    const texts: { [key: number]: string } = {
      1: 'Standard',
      2: 'Surveillance',
      3: 'Douteux',
      4: 'Irrecouvrable'
    };
    return texts[categorieId] || `Catégorie ${categorieId}`;
  }

  getMouvementBadgeClass(mouvement: string): string {
    const classes = {
      'CREATION': 'bg-primary',
      'REPRISE': 'bg-success',
      'AJUSTEMENT': 'bg-info'
    };
    return classes[mouvement as keyof typeof classes] || 'bg-secondary';
  }

  getMouvementText(mouvement: string): string {
    const texts = {
      'CREATION': 'Création',
      'REPRISE': 'Reprise',
      'AJUSTEMENT': 'Ajustement'
    };
    return texts[mouvement as keyof typeof texts] || mouvement;
  }

  getTotalProvisions(): number {
    return this.provisionList.reduce((total, provision) => total + provision.PrcMontantRequis, 0);
  }

  openAddProvisionModal(): void {
    const modalRef = this.modalService.open(FormeProvisionnementComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouvelle provision de créance ajoutée', result);
        this.provisionList = [...this.provisionList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditProvisionModal(provision: ProvisionCreance): void {
    const modalRef = this.modalService.open(FormeProvisionnementComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.provisionData = { ...provision };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Provision de créance mise à jour', result);
        const index = this.provisionList.findIndex(p => p.PrcId === result.PrcId);
        if (index !== -1) {
          this.provisionList[index] = result;
          this.provisionList = [...this.provisionList];
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteProvision(provision: ProvisionCreance): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette provision de créance ?`)) {
      this.provisionList = this.provisionList.filter(p => p.PrcId !== provision.PrcId);
      console.log('Provision de créance supprimée:', provision);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des provisions de créance en cours...');
  }

  viewProvisionDetails(provision: ProvisionCreance): void {
    console.log('Détails de la provision de créance:', provision);
    const ecart = provision.PrcMontantComptabilise ?
        Math.abs(provision.PrcMontantRequis - provision.PrcMontantComptabilise) : 0;

    alert(`Détails de la provision:
Compte: ${provision.CptId}
Catégorie: ${this.getCategorieText(provision.ClrId)}
Type: ${this.getMouvementText(provision.PrcTypeMouvement)}
Base calcul: ${provision.PrcBaseCalcul} €
Taux appliqué: ${provision.PrcTauxApplique}%
Montant théorique: ${provision.PrcMontantRequis} €
Montant comptabilisé: ${provision.PrcMontantComptabilise || 'Non spécifié'} €
Écart: ${ecart > 0 ? ecart + ' €' : 'Aucun'}`);
  }

  private getMockProvisions(): ProvisionCreance[] {
    return [
      {
        PrcId: 'PRC001',
        CptId: 'CPT001',
        ClrId: 2,
        PrcDateCalcul: new Date('2023-06-15'),
        PrcBaseCalcul: 50000.00,
        PrcTauxApplique: 10.0,
        PrcTauxReglementaireMin: 10.0,
        PrcMontantRequis: 5000.00,
        PrcMontantComptabilise: 5000.00,
        PrcTypeMouvement: 'CREATION',
        EcrComptaId: 'ECR001',
        PrcAgentCalcul: 1,
        PrcDateValidation: new Date('2023-06-16')
      },
      {
        PrcId: 'PRC002',
        CptId: 'CPT002',
        ClrId: 3,
        PrcDateCalcul: new Date('2023-07-20'),
        PrcBaseCalcul: 75000.00,
        PrcTauxApplique: 50.0,
        PrcTauxReglementaireMin: 50.0,
        PrcMontantRequis: 37500.00,
        PrcTypeMouvement: 'CREATION',
        PrcAgentCalcul: 2
      },
      {
        PrcId: 'PRC003',
        CptId: 'CPT003',
        ClrId: 1,
        PrcDateCalcul: new Date('2023-08-10'),
        PrcBaseCalcul: 100000.00,
        PrcTauxApplique: 1.0,
        PrcTauxReglementaireMin: 1.0,
        PrcMontantRequis: 1000.00,
        PrcMontantComptabilise: 800.00,
        PrcTypeMouvement: 'AJUSTEMENT',
        PrcJustification: 'Ajustement suite à réévaluation du risque',
        PrcAgentCalcul: 3
      }
    ];
  }

}
