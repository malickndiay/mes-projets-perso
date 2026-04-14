import { Component, inject, OnInit } from '@angular/core';
import { NgbDropdownModule, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule, DatePipe, NgClass } from "@angular/common";
import { FormHistoriqueCommunicationComponent } from "@/app/admin/gestion-clients/historiqueCommunication/form-historique-communication/form-historique-communication.component";
import { HistoriqueCommunicationService, HistoriqueCommunication } from '@/app/services/historique-communication.service';

@Component({
  selector: 'app-list-historique-communication',
  standalone:true,
  imports: [CommonModule, DatePipe, NgClass, NgbDropdownModule],
  templateUrl: './list-historique-communication.component.html',
  styleUrl: './list-historique-communication.component.scss'
})
export class ListHistoriqueCommunicationComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  private readonly communicationService = inject(HistoriqueCommunicationService);

  communicationList: HistoriqueCommunication[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadCommunications();
  }

  loadCommunications(): void {
    this.loading = true;
    const mockCommunications = this.getMockCommunications();
    
    this.communicationService.readAll({}, 0, 100).subscribe({
      next: (response) => {
        const apiCommunications = response.payload || [];
        this.communicationList = [...mockCommunications, ...apiCommunications.filter(
          (api: HistoriqueCommunication) => !mockCommunications.some(m => m.id === api.id)
        )];
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur chargement communications:', err);
        this.communicationList = mockCommunications;
        this.loading = false;
      }
    });
  }

  getStatutBadgeClass(statut?: string): string {
    const classes: { [key: string]: string } = {
      'ENVOYE': 'bg-success',
      'ECHEC': 'bg-danger',
      'EN_ATTENTE': 'bg-warning'
    };
    return classes[statut || ''] || 'bg-secondary';
  }

  getCanalBadgeClass(canal?: string): string {
    const classes: { [key: string]: string } = {
      'SMS': 'bg-info',
      'EMAIL': 'bg-primary',
      'PUSH_NOTIFICATION': 'bg-warning',
      'APPEL_AUTOMATISE': 'bg-success',
      'APPEL_MANUEL': 'bg-success',
      'VISITE_TERRAIN': 'bg-secondary',
      'WHATSAPP': 'bg-success',
      'COURRIER': 'bg-info'
    };
    return classes[canal || ''] || 'bg-secondary';
  }

  getCanalText(canal?: string): string {
    const texts: { [key: string]: string } = {
      'SMS': 'SMS',
      'EMAIL': 'Email',
      'PUSH_NOTIFICATION': 'Push notification',
      'APPEL_AUTOMATISE': 'Appel automatisé',
      'APPEL_MANUEL': 'Appel manuel',
      'VISITE_TERRAIN': 'Visite terrain',
      'WHATSAPP': 'WhatsApp',
      'COURRIER': 'Courrier'
    };
    return texts[canal || ''] || canal || '';
  }

  getTypeText(type?: string): string {
    const texts: { [key: string]: string } = {
      'RAPPEL_ECHEANCE': 'Rappel échéance',
      'NOTIFICATION_DEPOT': 'Notification dépôt',
      'NOTIFICATION_RETRAIT': 'Notification retrait',
      'CAMPAGNE_MARKETING': 'Campagne marketing',
      'ALERTE_SECURITE': 'Alerte sécurité',
      'INFORMATION_PRODUIT': 'Information produit',
      'SUIVI_RECLAMATION': 'Suivi réclamation',
      'AUTRE': 'Autre'
    };
    return texts[type || ''] || type || '';
  }

  openAddCommunicationModal(): void {
    const modalRef = this.modalService.open(FormHistoriqueCommunicationComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result: HistoriqueCommunication) => {
      if (result) {
        this.communicationService.create(result).subscribe({
          next: (response) => {
            console.log('Communication créée:', response);
            const newComm: HistoriqueCommunication = { ...result, id: response.payload?.id };
            this.communicationList = [newComm, ...this.communicationList];
          },
          error: (err) => {
            console.error('Erreur:', err);
            const newComm: HistoriqueCommunication = { ...result, id: Date.now() as any };
            this.communicationList = [newComm, ...this.communicationList];
          }
        });
      }
    }).catch(() => {});
  }

  openEditCommunicationModal(communication: HistoriqueCommunication): void {
    const modalRef = this.modalService.open(FormHistoriqueCommunicationComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.communicationData = { ...communication };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result: HistoriqueCommunication) => {
      if (result) {
        this.communicationService.update(result).subscribe({
          next: () => {
            const index = this.communicationList.findIndex(c => c.id === result.id);
            if (index !== -1) {
              this.communicationList[index] = result;
            }
          },
          error: () => {
            const index = this.communicationList.findIndex(c => c.id === result.id);
            if (index !== -1) {
              this.communicationList[index] = result;
            }
          }
        });
      }
    }).catch(() => {});
  }

  deleteCommunication(communication: HistoriqueCommunication): void {
    if (confirm(`Supprimer cette communication ?`)) {
      if (communication.id) {
        this.communicationService.delete(communication.id).subscribe({
          next: () => {
            this.communicationList = this.communicationList.filter(c => c.id !== communication.id);
          },
          error: () => {
            this.communicationList = this.communicationList.filter(c => c.id !== communication.id);
          }
        });
      }
    }
  }

  viewCommunicationDetails(communication: HistoriqueCommunication): void {
    alert(`Détails de la communication:\n\nClient ID: ${communication.cliId}\nCanal: ${this.getCanalText(communication.canal)}\nType: ${this.getTypeText(communication.type)}\nObjet: ${communication.objet || ''}\nStatut: ${communication.statutEnvoi || ''}`);
  }

  exportToExcel(): void {
    const headers = ['ID', 'Client', 'Date', 'Canal', 'Type', 'Objet', 'Statut'];
    const rows = this.communicationList.map(c => [
      c.id?.toString() || '',
      'CLI' + c.cliId,
      c.date ? new Date(c.date).toLocaleDateString() : '',
      this.getCanalText(c.canal || ''),
      this.getTypeText(c.type || ''),
      c.objet || '',
      c.statutEnvoi || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `historique_communication_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private getMockCommunications(): HistoriqueCommunication[] {
    return [
      { id: 1, cliId: 1, date: new Date('2023-01-15'), canal: 'SMS', objet: 'Rappel échéance prêt', contenu: 'Echéance prévue pour le 20/01/2023', type: 'RAPPEL_ECHEANCE', statutEnvoi: 'ENVOYE', agentId: 1 },
      { id: 2, cliId: 2, date: new Date('2023-02-20'), canal: 'EMAIL', objet: 'Notification de dépôt', contenu: 'Votre compte a été crédité', type: 'NOTIFICATION_DEPOT', statutEnvoi: 'ENVOYE', agentId: 2 },
      { id: 3, cliId: 3, date: new Date('2023-03-10'), canal: 'APPEL_MANUEL', objet: 'Suivi réclamation', contenu: 'Visite de suivi', type: 'SUIVI_RECLAMATION', statutEnvoi: 'ENVOYE', agentId: 3 }
    ];
  }
}
