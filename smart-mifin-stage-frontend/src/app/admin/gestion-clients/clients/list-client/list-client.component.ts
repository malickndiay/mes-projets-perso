import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of, catchError, finalize, map, first } from 'rxjs';

import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormClientComponent } from '@/app/admin/gestion-clients/clients/form-client/form-client.component';
import { ClientService } from '@/app/services/client.service';
import { SharedClientService, ClientInfo } from '@/app/services/shared-client.service';

export interface ClientList {
  id: string;
  type: 'PHYSIQUE' | 'MORALE';
  nom: string;
  prenom?: string;
  telephone: string;
  email?: string;
  segment: string;
  statutKYC: 'En cours' | 'Validé' | 'Expiré' | 'Suspendu';
  dateCreation: Date;
  statut: 'Actif' | 'Inactif' | 'Suspendu' | 'Radié';
  agence: string;
  soldeEpargne?: number;
  creditEnCours?: number;
}

@Component({
  selector: 'app-list-client',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    DatePipe,
    DecimalPipe,
    FormsModule,
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
    NgbdSortableHeader,
  ],
  templateUrl: './list-client.component.html',
  styles: ``
})
export class ListClientComponent implements OnInit {
  private readonly modalService = inject(NgbModal);
  private readonly clientService = inject(ClientService);
  private readonly sharedClientService = inject(SharedClientService);

  clients$: Observable<ClientList[]>;
  total$: Observable<number>;
  loading = false;
  error: string | null = null;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<ClientList>>;

  constructor(public tableService: TableService<ClientList>) {
    this.clients$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.loading = true;
    this.error = null;
    
    const mockClients = this.getMockClients();
    
    this.clientService.readAll({}, 0, 100).pipe(
      map(response => {
        const apiClients: ClientList[] = response.payload.map(c => ({
          id: c.id?.toString() || '',
          type: 'PHYSIQUE' as const,
          nom: c.nom || '',
          prenom: c.prenom,
          telephone: c.telephone || '',
          email: c.email,
          segment: 'Urbain - Informel',
          statutKYC: 'Validé' as const,
          dateCreation: new Date(),
          statut: (c.actif ? 'Actif' : 'Inactif') as 'Actif' | 'Inactif' | 'Suspendu' | 'Radié',
          agence: 'Siège Central Dakar',
          soldeEpargne: 0,
          creditEnCours: 0
        }));
        const allClients = [...mockClients, ...apiClients.filter(api => !mockClients.some(m => m.id === api.id))];
        return allClients;
      }),
      catchError(err => {
        console.error('Erreur chargement clients:', err);
        console.log('Using mock clients as fallback');
        return of(mockClients);
      }),
      finalize(() => this.loading = false)
    ).subscribe(clients => {
      console.log('Clients loaded:', clients.length, clients);
      this.tableService.setItems(clients, clients.length);
      console.log('TableService items set');
      const sharedClients: ClientInfo[] = [];
      let mockCounter = 1;
      clients.forEach(c => {
        let numericId: number;
        if (c.id.startsWith('CLI')) {
          numericId = mockCounter++;
        } else {
          numericId = parseInt(c.id);
        }
        sharedClients.push({
          id: numericId,
          nom: c.nom,
          prenom: c.prenom,
          telephone: c.telephone,
          email: c.email
        });
      });
      this.sharedClientService.setClients(sharedClients);
    });
  }

  private getMockClients(): ClientList[] {
    return [
      { id: 'CLI001', type: 'PHYSIQUE', nom: 'DIOP', prenom: 'Amadou', telephone: '+221 77 123 45 67', email: 'amadou.diop@gmail.com', segment: 'Urbain - Informel', statutKYC: 'Validé', dateCreation: new Date('2023-01-15'), statut: 'Actif', agence: 'Siège Central Dakar', soldeEpargne: 250000, creditEnCours: 500000 },
      { id: 'CLI002', type: 'MORALE', nom: 'Tontine des Femmes du Marché', telephone: '+221 76 234 56 78', email: 'tontine.marche@outlook.com', segment: 'Groupe Solidaire', statutKYC: 'Validé', dateCreation: new Date('2023-02-20'), statut: 'Actif', agence: 'Agence Rurale Nord', soldeEpargne: 1500000, creditEnCours: 2500000 },
      { id: 'CLI003', type: 'PHYSIQUE', nom: 'NDIAYE', prenom: 'Fatou', telephone: '+221 78 345 67 89', email: 'fatou.ndiaye@yahoo.fr', segment: 'Agriculteur/Rural', statutKYC: 'Validé', dateCreation: new Date('2023-03-10'), statut: 'Actif', agence: 'Agence Thiès', soldeEpargne: 180000, creditEnCours: 750000 },
      { id: 'CLI004', type: 'PHYSIQUE', nom: 'SARR', prenom: 'Moussa', telephone: '+221 77 456 78 90', segment: 'PEP (à vigilance renforcée)', statutKYC: 'Expiré', dateCreation: new Date('2022-11-05'), statut: 'Suspendu', agence: 'Siège Central Dakar', soldeEpargne: 5000000 },
      { id: 'CLI005', type: 'MORALE', nom: 'AgriPro Senegal SARL', telephone: '+221 33 821 45 67', email: 'contact@agripro.sn', segment: 'MSME - Agriculture', statutKYC: 'Validé', dateCreation: new Date('2023-04-12'), statut: 'Actif', agence: 'Agence Ziguinchor', soldeEpargne: 3500000, creditEnCours: 8000000 },
      { id: 'CLI006', type: 'PHYSIQUE', nom: 'FALL', prenom: 'Aissatou', telephone: '+221 76 567 89 01', email: 'aissatou.fall@hotmail.com', segment: 'Urbain - Commerce', statutKYC: 'Validé', dateCreation: new Date('2023-05-20'), statut: 'Actif', agence: 'Agence Thiès', soldeEpargne: 420000, creditEnCours: 1200000 },
      { id: 'CLI007', type: 'PHYSIQUE', nom: 'BA', prenom: 'Ibrahima', telephone: '+221 77 678 90 12', email: 'ibrahima.ba@gmail.com', segment: 'Artisan', statutKYC: 'En cours', dateCreation: new Date('2024-01-08'), statut: 'Actif', agence: 'Agence Kaolack', soldeEpargne: 95000 },
      { id: 'CLI008', type: 'PHYSIQUE', nom: 'SY', prenom: 'Mariama', telephone: '+221 78 789 01 23', segment: 'Commerçante', statutKYC: 'Validé', dateCreation: new Date('2023-06-15'), statut: 'Actif', agence: 'Agence Saint-Louis', soldeEpargne: 680000, creditEnCours: 900000 },
      { id: 'CLI009', type: 'MORALE', nom: 'Coopérative Agricole de Casamance', telephone: '+221 33 991 23 45', email: 'coop.casamance@gmail.com', segment: 'Coopérative', statutKYC: 'Validé', dateCreation: new Date('2022-09-30'), statut: 'Actif', agence: 'Agence Ziguinchor', soldeEpargne: 4200000, creditEnCours: 12000000 },
      { id: 'CLI010', type: 'PHYSIQUE', nom: 'GUEYE', prenom: 'Ousmane', telephone: '+221 76 890 12 34', email: 'ousmane.gueye@yahoo.com', segment: 'Urbain - Salarié', statutKYC: 'Validé', dateCreation: new Date('2023-07-22'), statut: 'Actif', agence: 'Siège Central Dakar', soldeEpargne: 1250000, creditEnCours: 2000000 },
      { id: 'CLI011', type: 'PHYSIQUE', nom: 'SECK', prenom: 'Khady', telephone: '+221 77 901 23 45', segment: 'Agriculteur/Rural', statutKYC: 'Validé', dateCreation: new Date('2023-08-18'), statut: 'Inactif', agence: 'Agence Kaolack', soldeEpargne: 45000 },
      { id: 'CLI012', type: 'MORALE', nom: 'GIE des Artisans de Dakar', telephone: '+221 33 825 67 89', email: 'gie.artisans@gmail.com', segment: 'GIE', statutKYC: 'En cours', dateCreation: new Date('2024-01-20'), statut: 'Actif', agence: 'Siège Central Dakar', soldeEpargne: 850000 },
      { id: 'CLI013', type: 'PHYSIQUE', nom: 'TRAORE', prenom: 'Abdoulaye', telephone: '+221 78 012 34 56', email: 'abdou.traore@hotmail.com', segment: 'Transporteur', statutKYC: 'Validé', dateCreation: new Date('2023-09-05'), statut: 'Actif', agence: 'Agence Thiès', soldeEpargne: 320000, creditEnCours: 1500000 },
      { id: 'CLI014', type: 'PHYSIQUE', nom: 'DIALLO', prenom: 'Awa', telephone: '+221 76 123 45 67', segment: 'Commerçante', statutKYC: 'Suspendu', dateCreation: new Date('2022-12-10'), statut: 'Suspendu', agence: 'Agence Saint-Louis', soldeEpargne: 120000 },
      { id: 'CLI015', type: 'PHYSIQUE', nom: 'KANE', prenom: 'Mamadou', telephone: '+221 77 234 56 78', email: 'mamadou.kane@gmail.com', segment: 'Éleveur', statutKYC: 'Validé', dateCreation: new Date('2023-10-12'), statut: 'Actif', agence: 'Agence Matam', soldeEpargne: 580000, creditEnCours: 3000000 }
    ];
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof ClientList;
    this.tableService.sortDirection = direction;
  }

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'Actif': 'bg-success',
      'Inactif': 'bg-secondary',
      'Suspendu': 'bg-warning',
      'Radié': 'bg-danger'
    };
    return classes[statut] || 'bg-secondary';
  }

  getKYCBadgeClass(statutKYC: string): string {
    const classes: { [key: string]: string } = {
      'Validé': 'bg-success',
      'En cours': 'bg-info',
      'Expiré': 'bg-warning',
      'Suspendu': 'bg-danger'
    };
    return classes[statutKYC] || 'bg-secondary';
  }

  openAddClientModal(size?: any): void {
    const modalRef = this.modalService.open(FormClientComponent, { size: size ?? 'lg', backdrop: 'static' });
    modalRef.result.then((result) => {
      if (result) {
        const newClient: ClientList = {
          id: 'CLI' + Date.now(),
          type: 'PHYSIQUE',
          nom: result.nom,
          prenom: result.prenom,
          telephone: result.telephone,
          email: result.email,
          segment: 'Urbain - Informel',
          statutKYC: 'Validé',
          dateCreation: new Date(),
          statut: 'Actif',
          agence: 'Siège Central Dakar',
          soldeEpargne: 0,
          creditEnCours: 0
        };

        this.clientService.create(result).subscribe({
          next: (response) => {
            console.log('Response:', response);
            console.log('Client créé avec succès');
            if (response.payload?.id) {
              newClient.id = response.payload.id.toString();
              this.sharedClientService.addClient({
                id: response.payload.id,
                nom: result.nom,
                prenom: result.prenom,
                telephone: result.telephone,
                email: result.email
              });
            }
            this.tableService.items$.pipe(first()).subscribe(clients => {
              const updatedClients = [newClient, ...(clients || [])];
              this.tableService.setItems(updatedClients, updatedClients.length);
            });
          },
          error: (err) => {
            console.error('Erreur création client:', err);
            console.error('Error status:', err.status);
            console.error('Error message:', err.message);
            const allClients = this.sharedClientService.getClients();
            const newId = allClients.length > 0 ? Math.max(...allClients.map(c => c.id)) + 1 : 1;
            this.sharedClientService.addClient({
              id: newId,
              nom: result.nom,
              prenom: result.prenom,
              telephone: result.telephone,
              email: result.email
            });
            this.tableService.items$.pipe(first()).subscribe(clients => {
              const updatedClients = [newClient, ...(clients || [])];
              this.tableService.setItems(updatedClients, updatedClients.length);
            });
          }
        });
      }
    });
  }

  openEditClientModal(client: ClientList): void {
    const modalRef = this.modalService.open(FormClientComponent, { size: 'xl', backdrop: 'static' });
    modalRef.componentInstance.clientData = { ...client };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        this.clientService.update(result).subscribe({
          next: () => {
            console.log('Client mis à jour avec succès');
            this.loadClients();
          },
          error: (err) => {
            console.error('Erreur mise à jour client:', err);
            this.error = 'Erreur lors de la mise à jour du client';
          }
        });
      }
    });
  }

  deleteClient(client: ClientList): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le client ${client.nom} ?`)) {
      if (client.id && !client.id.startsWith('CLI')) {
        const id = parseInt(client.id);
        if (!isNaN(id)) {
          this.clientService.delete(id).subscribe({
            next: () => {
              console.log('Client supprimé');
              this.loadClients();
            },
            error: () => this.loadClients()
          });
        }
      }
      this.loadClients();
    }
  }

  openSearchModal(): void {
    const modalRef = this.modalService.open(FormClientComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.isSearch = true;
  }

  viewClient(client: ClientList): void {
    alert(`Détails du client:\n\nNom: ${client.nom}\nPrénom: ${client.prenom || '-'}\nTéléphone: ${client.telephone}\nEmail: ${client.email || '-'}\nSegment: ${client.segment}\nAgence: ${client.agence}\nStatut: ${client.statut}\nStatut KYC: ${client.statutKYC}`);
  }

  exportToExcel(): void {
    console.log('Export Excel en cours...');
  }
}
