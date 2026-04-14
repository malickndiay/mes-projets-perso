import {Component, inject, QueryList, ViewChildren, OnInit} from '@angular/core';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { NgbDropdownModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TableHeaderComponent } from "@component/table/table-header/table-header.component";
import { TableFooterComponent } from "@component/table/table-footer/table-footer.component";
import { NgbdSortableHeader } from "@core/directive/sortable.directive";
import { TableService } from "@core/service/table.service";
import { FormConsentementClientComponent } from "@/app/admin/gestion-clients/consentementClient/form-consentement-client/form-consentement-client.component";
import { ConsentementClientService, ConsentementClient } from '@/app/services/consentement-client.service';

@Component({
  selector: 'app-list-consentement-client',
  standalone:true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
  ],
  templateUrl: './list-consentement-client.component.html',
  styleUrl: './list-consentement-client.component.scss'
})
export class ListConsentementClientComponent implements OnInit {

  private readonly modalService = inject(NgbModal);
  private readonly consentementService = inject(ConsentementClientService);

  consentements: ConsentementClient[] = [];
  loading = false;

  constructor(public tableService: TableService<ConsentementClient>) {}

  ngOnInit(): void {
    this.loadConsentements();
  }

  loadConsentements(): void {
    this.loading = true;
    const mockConsentements = this.getMockConsentements();
    
    this.consentementService.readAll({}, 0, 100).subscribe({
      next: (response) => {
        const apiConsentements = response.payload || [];
        this.consentements = [...mockConsentements, ...apiConsentements.filter(
          (api: ConsentementClient) => !mockConsentements.some(m => m.id === api.id)
        )];
        this.tableService.setItems(this.consentements, this.consentements.length);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur chargement consentements:', err);
        this.consentements = mockConsentements;
        this.tableService.setItems(this.consentements, this.consentements.length);
        this.loading = false;
      }
    });
  }

  getTypeBadgeClass(type: string): string {
    const classes: { [key: string]: string } = {
      'BIC_CONSULTATION': 'bg-info',
      'BIC_ALIMENTATION': 'bg-primary',
      'MARKETING': 'bg-warning',
      'TRAITEMENT_DONNEES_SENSIBLES': 'bg-purple'
    };
    return classes[type] || 'bg-secondary';
  }

  getTypeText(type: string): string {
    const texts: { [key: string]: string } = {
      'BIC_CONSULTATION': 'BIC Consultation',
      'BIC_ALIMENTATION': 'BIC Alimentation',
      'MARKETING': 'Marketing',
      'TRAITEMENT_DONNEES_SENSIBLES': 'Traitement données sensibles'
    };
    return texts[type] || type;
  }

  getSourceBadgeClass(source: string): string {
    const classes: { [key: string]: string } = {
      'WEB': 'bg-primary',
      'MOBILE': 'bg-info',
      'AGENCE': 'bg-success',
      'TELEPHONE': 'bg-warning',
      'EMAIL': 'bg-secondary'
    };
    return classes[source] || 'bg-secondary';
  }

  getSourceText(source: string): string {
    const texts: { [key: string]: string } = {
      'WEB': 'Web',
      'MOBILE': 'Mobile',
      'AGENCE': 'Agence',
      'TELEPHONE': 'Téléphone',
      'EMAIL': 'Email'
    };
    return texts[source] || source;
  }

  getStatutBadgeClass(statut: boolean): string {
    return statut ? 'bg-success' : 'bg-danger';
  }

  getStatutText(statut: boolean): string {
    return statut ? 'Actif' : 'Révoqué';
  }

  getConformiteBadgeClass(conforme: boolean): string {
    return conforme ? 'bg-success' : 'bg-warning';
  }

  getConformiteText(conforme: boolean): string {
    return conforme ? 'Conforme' : 'Non conforme';
  }

  openAddConsentementModal(): void {
    const modalRef = this.modalService.open(FormConsentementClientComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result: ConsentementClient) => {
      if (result) {
        this.consentementService.create(result).subscribe({
          next: (response) => {
            console.log('Consentement créé:', response);
            const newConsentement: ConsentementClient = {
              ...result,
              id: response.payload?.id
            };
            this.consentements = [newConsentement, ...this.consentements];
            this.tableService.setItems(this.consentements, this.consentements.length);
          },
          error: (err) => {
            console.error('Erreur:', err);
            const newConsentement: ConsentementClient = { ...result, id: Date.now() as any };
            this.consentements = [newConsentement, ...this.consentements];
            this.tableService.setItems(this.consentements, this.consentements.length);
          }
        });
      }
    }).catch(() => {});
  }

  openEditConsentementModal(consentement: ConsentementClient): void {
    const modalRef = this.modalService.open(FormConsentementClientComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.consentementData = { ...consentement };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result: ConsentementClient) => {
      if (result) {
        this.consentementService.update(result).subscribe({
          next: () => {
            const index = this.consentements.findIndex(c => c.id === result.id);
            if (index !== -1) {
              this.consentements[index] = result;
              this.tableService.setItems([...this.consentements], this.consentements.length);
            }
          },
          error: () => {
            const index = this.consentements.findIndex(c => c.id === result.id);
            if (index !== -1) {
              this.consentements[index] = result;
              this.tableService.setItems([...this.consentements], this.consentements.length);
            }
          }
        });
      }
    }).catch(() => {});
  }

  deleteConsentement(consentement: ConsentementClient): void {
    if (confirm(`Supprimer ce consentement ?`)) {
      if (consentement.id) {
        this.consentementService.delete(consentement.id).subscribe({
          next: () => {
            this.consentements = this.consentements.filter(c => c.id !== consentement.id);
            this.tableService.setItems(this.consentements, this.consentements.length);
          },
          error: () => {
            this.consentements = this.consentements.filter(c => c.id !== consentement.id);
            this.tableService.setItems(this.consentements, this.consentements.length);
          }
        });
      }
    }
  }

  toggleConsentementStatus(consentement: ConsentementClient): void {
    const newStatus = !consentement.statut;
    if (confirm(`Êtes-vous sûr de vouloir ${newStatus ? 'activer' : 'révoquer'} ce consentement ?`)) {
      const updatedConsentement: ConsentementClient = {
        ...consentement,
        statut: newStatus,
        dateRevocation: newStatus ? undefined : new Date()
      };
      if (consentement.id) {
        this.consentementService.update(updatedConsentement).subscribe({
          next: () => {
            const index = this.consentements.findIndex(c => c.id === consentement.id);
            if (index !== -1) {
              this.consentements[index] = updatedConsentement;
              this.tableService.setItems([...this.consentements], this.consentements.length);
            }
          },
          error: () => {
            const index = this.consentements.findIndex(c => c.id === consentement.id);
            if (index !== -1) {
              this.consentements[index] = updatedConsentement;
              this.tableService.setItems([...this.consentements], this.consentements.length);
            }
          }
        });
      }
    }
  }

  viewConsentementDetails(consentement: ConsentementClient): void {
    alert(`Détails du consentement:\n\nType: ${this.getTypeText(consentement.type)}\nClient ID: ${consentement.cliId}\nStatut: ${this.getStatutText(consentement.statut)}\nSource: ${this.getSourceText(consentement.source || '')}\nDate obtention: ${consentement.dateObtention}\nConforme: ${this.getConformiteText(consentement.conformeLoi ?? false)}`);
  }

  exportToExcel(): void {
    const headers = ['ID', 'Client', 'Type', 'Statut', 'Source', 'Date Obtention', 'Conforme'];
    const rows = this.consentements.map(c => [
      c.id?.toString() || '',
      'CLI' + c.cliId,
      this.getTypeText(c.type),
      c.statut ? 'Actif' : 'Inactif',
      this.getSourceText(c.source || ''),
      c.dateObtention ? new Date(c.dateObtention).toLocaleDateString() : '',
      c.conformeLoi ? 'Oui' : 'Non'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `consentements_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private getMockConsentements(): ConsentementClient[] {
    return [
      { id: 1, cliId: 1, type: 'MARKETING', statut: true, dateObtention: new Date('2023-01-15'), source: 'AGENCE', conformeLoi: true },
      { id: 2, cliId: 2, type: 'BIC_CONSULTATION', statut: false, dateObtention: new Date('2023-02-20'), dateRevocation: new Date('2023-03-01'), source: 'MOBILE', conformeLoi: true },
      { id: 3, cliId: 3, type: 'TRAITEMENT_DONNEES_SENSIBLES', statut: true, dateObtention: new Date('2023-03-10'), source: 'WEB', conformeLoi: false },
      { id: 4, cliId: 1, type: 'BIC_ALIMENTATION', statut: true, dateObtention: new Date('2023-04-05'), source: 'EMAIL', conformeLoi: true }
    ];
  }
}
