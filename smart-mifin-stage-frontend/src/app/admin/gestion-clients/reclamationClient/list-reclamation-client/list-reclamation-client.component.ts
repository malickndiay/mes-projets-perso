import { Component, inject, OnInit } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass } from "@angular/common";
import { FormReclamationClientComponent } from "@/app/admin/gestion-clients/reclamationClient/form-reclamation-client/form-reclamation-client.component";
import { FormHistoriqueCommunicationComponent } from "@/app/admin/gestion-clients/historiqueCommunication/form-historique-communication/form-historique-communication.component";
import { ReclamationClientService, ReclamationClient } from '@/app/services/reclamation-client.service';
import { HistoriqueCommunicationService, HistoriqueCommunication } from '@/app/services/historique-communication.service';

@Component({
  selector: 'app-list-reclamation-client',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    NgbDropdownModule
  ],
  templateUrl: './list-reclamation-client.component.html',
  styleUrls: ['./list-reclamation-client.component.scss']
})
export class ListReclamationClientComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  private readonly reclamationService = inject(ReclamationClientService);
  private readonly communicationService = inject(HistoriqueCommunicationService);

  reclamationList: ReclamationClient[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadReclamations();
  }

  loadReclamations(): void {
    this.loading = true;
    const mockReclamations = this.getMockReclamations();
    
    this.reclamationService.readAll({}, 0, 100).subscribe({
      next: (response) => {
        const apiReclamations = response.payload || [];
        this.reclamationList = [...mockReclamations, ...apiReclamations.filter(
          (api: ReclamationClient) => !mockReclamations.some(m => m.id === api.id)
        )];
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur chargement réclamations:', err);
        this.reclamationList = mockReclamations;
        this.loading = false;
      }
    });
  }

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'OUVERTE': 'bg-primary',
      'EN_COURS': 'bg-info',
      'ESCALADE': 'bg-warning',
      'RESOLUE': 'bg-success',
      'CLOTUREE': 'bg-secondary'
    };
    return classes[statut] || 'bg-secondary';
  }

  getPrioriteBadgeClass(priorite: string): string {
    const classes: { [key: string]: string } = {
      'FAIBLE': 'bg-success',
      'NORMALE': 'bg-info',
      'ELEVEE': 'bg-warning'
    };
    return classes[priorite] || 'bg-secondary';
  }

  getTypeText(type: string): string {
    const texts: { [key: string]: string } = {
      'ERREUR_TRANSACTION': 'Erreur transaction',
      'PROBLEME_PRET': 'Problème prêt',
      'FRAIS_INCORRECTS': 'Frais incorrects',
      'SERVICE_CLIENT': 'Service client',
      'DELAI_TRAITEMENT': 'Délai traitement',
      'PRODUIT_NON_CONFORME': 'Produit non conforme',
      'AUTRE': 'Autre'
    };
    return texts[type] || type;
  }

  getCanalText(canal: string): string {
    const texts: { [key: string]: string } = {
      'TELEPHONE': 'Téléphone',
      'EMAIL': 'Email',
      'AGENCE': 'Agence',
      'PORTAIL_CLIENT': 'Portail client',
      'COURRIER': 'Courrier',
      'RESEAUX_SOCIAUX': 'Réseaux sociaux'
    };
    return texts[canal] || canal;
  }

  openAddReclamationModal(): void {
    const modalRef = this.modalService.open(FormReclamationClientComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('=== Envoi de la réclamation ===', result);
        this.reclamationService.create(result).subscribe({
          next: (response) => {
            console.log('=== Réclamation créée avec succès ===', response);
            const newReclam: ReclamationClient = {
              ...result,
              id: response.payload?.id,
              numeroReference: response.payload?.numeroReference || result.numeroReference
            };
            this.reclamationList = [newReclam, ...this.reclamationList];
          },
          error: (err) => {
            console.error('=== Erreur création réclamation ===', err);
            alert('Erreur: ' + (err.message || 'Impossible de créer la réclamation'));
          }
        });
      }
    }).catch(() => {});
  }

  openEditReclamationModal(reclamation: ReclamationClient): void {
    const modalRef = this.modalService.open(FormReclamationClientComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.reclamationData = { ...reclamation };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        this.reclamationService.update(result).subscribe({
          next: (response) => {
            console.log('Réclamation mise à jour');
            const index = this.reclamationList.findIndex(r => r.id === result.id);
            if (index !== -1) {
              this.reclamationList[index] = { ...result, id: response.payload?.id };
            }
          },
          error: () => {
            const index = this.reclamationList.findIndex(r => r.id === result.id);
            if (index !== -1) {
              this.reclamationList[index] = result;
            }
          }
        });
      }
    }).catch(() => {});
  }

  deleteReclamation(reclamation: ReclamationClient): void {
    if (confirm(`Supprimer la réclamation ${reclamation.numeroReference || ''} ?`)) {
      if (reclamation.id) {
        this.reclamationService.delete(reclamation.id).subscribe({
          next: () => {
            this.reclamationList = this.reclamationList.filter(r => r.id !== reclamation.id);
          },
          error: () => {
            this.reclamationList = this.reclamationList.filter(r => r.id !== reclamation.id);
          }
        });
      } else {
        this.reclamationList = this.reclamationList.filter(r => r !== reclamation);
      }
    }
  }

  viewReclamationDetails(reclamation: ReclamationClient): void {
    const details = `Détails de la réclamation:
Référence: ${reclamation.numeroReference || 'N/A'}
Client ID: ${reclamation.cliId}
Type: ${this.getTypeText(reclamation.type || '')}
Canal: ${this.getCanalText(reclamation.canal || '')}
Description: ${reclamation.description}
Statut: ${reclamation.statut}
Priorité: ${reclamation.priorite}
Date soumission: ${reclamation.dateSoumission}`;
    alert(details);
  }

  openAddCommunicationModal(reclamation: ReclamationClient): void {
    const modalRef = this.modalService.open(FormHistoriqueCommunicationComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.communicationData = { 
      cliId: reclamation.cliId 
    };
    modalRef.result.then((result: HistoriqueCommunication) => {
      if (result) {
        this.communicationService.create(result).subscribe({
          next: (response) => {
            console.log('Communication ajoutée:', response);
            alert('Communication ajoutée avec succès');
          },
          error: (err) => {
            console.error('Erreur:', err);
            alert('Erreur lors de l\'ajout de la communication');
          }
        });
      }
    }).catch(() => {});
  }

  exportToExcel(): void {
    const headers = ['Référence', 'Client', 'Date', 'Type', 'Canal', 'Statut', 'Priorité', 'Description'];
    const rows = this.reclamationList.map(r => [
      r.numeroReference || 'N/A',
      'CLI' + r.cliId,
      r.dateSoumission ? new Date(r.dateSoumission).toLocaleDateString() : '',
      this.getTypeText(r.type || ''),
      this.getCanalText(r.canal || ''),
      r.statut,
      r.priorite,
      r.description
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reclamations_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private getMockReclamations(): ReclamationClient[] {
    return [
      { 
        id: 1, cliId: 1, numeroReference: 'RCM2301001', dateSoumission: new Date('2023-01-15'), 
        canal: 'EMAIL', type: 'ERREUR_TRANSACTION', description: 'Transaction débitée deux fois sur le compte',
        statut: 'RESOLUE', priorite: 'HAUTE', agentResponsableId: 1, delaiResolution: new Date('2023-01-20')
      },
      { 
        id: 2, cliId: 2, numeroReference: 'RCM2302001', dateSoumission: new Date('2023-02-20'), 
        canal: 'TELEPHONE', type: 'SERVICE_CLIENT', description: 'Mauvaise information donnée par le service client',
        statut: 'EN_COURS', priorite: 'HAUTE', agentResponsableId: 2, delaiResolution: new Date('2023-02-25')
      },
      { 
        id: 3, cliId: 3, numeroReference: 'RCM2303001', dateSoumission: new Date('2023-03-15'), 
        canal: 'AGENCE', type: 'FRAIS_INCORRECTS', description: 'Demande de remboursement pour frais injustifiés',
        statut: 'OUVERTE', priorite: 'MOYENNE', agentResponsableId: 1, delaiResolution: new Date('2023-03-22')
      }
    ];
  }
}
