import { Component, inject } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass } from "@angular/common";
import {
  FormSanctionsFiltrageComponent
} from "@/app/admin/gestion-clients/sanctionsFiltrage/form-sanctions-filtrage/form-sanctions-filtrage.component";

export interface SanctionsFiltrage {
  SncId: string;
  CliId: string;
  SncDateFiltrage: Date;
  SncListeUtilisee: string;
  SncResultat: 'OK' | 'HIT' | 'FALSE_POSITIVE';
  SncMatchDetail?: string;
  SncActionPrise: 'AUCUNE' | 'CLOTURE' | 'BLOCAGE' | 'ALERTE';
  SncPisteAudit: string;
}

@Component({
  selector: 'app-list-sanctions-filtrage',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    NgbDropdownModule,
    FormSanctionsFiltrageComponent
  ],
  templateUrl: './list-sanctions-filtrage.component.html',
  styleUrl: './list-sanctions-filtrage.component.scss'
})
export class ListSanctionsFiltrageComponent {
  private readonly modalService = inject(NgbModal);

  sanctionsList: SanctionsFiltrage[] = this.getMockSanctions();

  getResultatBadgeClass(resultat: string): string {
    const classes = {
      'OK': 'bg-success',
      'HIT': 'bg-danger',
      'FALSE_POSITIVE': 'bg-warning'
    };
    return classes[resultat as keyof typeof classes] || 'bg-secondary';
  }

  openAddSanctionsModal(): void {
    const modalRef = this.modalService.open(FormSanctionsFiltrageComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau filtrage sanctions ajouté', result);
        // Ajouter le nouveau profil à la liste
        this.sanctionsList = [...this.sanctionsList, result];
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  openEditSanctionsModal(sanctions: SanctionsFiltrage): void {
    const modalRef = this.modalService.open(FormSanctionsFiltrageComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.sanctionsData = { ...sanctions };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Filtrage sanctions mis à jour', result);
        // Mettre à jour la liste
        const index = this.sanctionsList.findIndex(s => s.SncId === result.SncId);
        if (index !== -1) {
          this.sanctionsList[index] = result;
          this.sanctionsList = [...this.sanctionsList]; // Trigger change detection
        }
      }
    }).catch(() => {
      // Modal dismissed
    });
  }

  deleteSanctions(sanctions: SanctionsFiltrage): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ce filtrage sanctions ?`)) {
      this.sanctionsList = this.sanctionsList.filter(s => s.SncId !== sanctions.SncId);
      console.log('Filtrage sanctions supprimé:', sanctions);
    }
  }

  exportToExcel(): void {
    console.log('Export Excel des filtrages sanctions en cours...');
  }

  viewSanctionsDetails(sanctions: SanctionsFiltrage): void {
    console.log('Détails du filtrage sanctions:', sanctions);
  }

  private getMockSanctions(): SanctionsFiltrage[] {
    return [
      {
        SncId: '1',
        CliId: 'CLI001',
        SncDateFiltrage: new Date('2023-01-15T10:30:00'),
        SncListeUtilisee: 'OFAC SDN List',
        SncResultat: 'OK',
        SncMatchDetail: '',
        SncActionPrise: 'AUCUNE',
        SncPisteAudit: 'AUDIT001'
      },
      {
        SncId: '2',
        CliId: 'CLI002',
        SncDateFiltrage: new Date('2023-02-20T14:45:00'),
        SncListeUtilisee: 'UE Sanctions List',
        SncResultat: 'HIT',
        SncMatchDetail: 'Correspondance partielle sur le nom',
        SncActionPrise: 'ALERTE',
        SncPisteAudit: 'AUDIT002'
      }
    ];
  }
}