import {Component, inject, QueryList, ViewChildren} from '@angular/core';
import {AsyncPipe, CommonModule, DatePipe} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgbDropdownModule, NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {TableHeaderComponent} from "@component/table/table-header/table-header.component";
import {NgbdSortableHeader, SortEvent} from "@core/directive/sortable.directive";
import {TableFooterComponent} from "@component/table/table-footer/table-footer.component";
import {Observable} from "rxjs";
import {TableService} from "@core/service/table.service";
import {
  FormMembreGroupeComponent
} from "@/app/admin/gestion-clients/membreGroupe/form-membre-groupe/form-membre-groupe.component";

// membre-groupe.model.ts
export interface MembreGroupe {
  MembreId: string;
  GroupeId: string;
  CliId: string;
  RoleDansGroupe: 'PRESIDENT' | 'SECRETAIRE' | 'TRESORIER' | 'MEMBRE';
  DateAdhesion: Date;
  StatutMembre: 'ACTIF' | 'SUSPENDU' | 'SORTI';
  PartSociale?: number;
}

@Component({
  selector: 'app-list-membre-groupe',
  standalone:true,
  imports: [
    AsyncPipe,
    CommonModule,
    DatePipe,
    FormsModule,
    NgbDropdownModule,
    TableHeaderComponent,
    TableFooterComponent,
    NgbdSortableHeader,

  ],
  templateUrl: './list-membre-groupe.component.html',
  styleUrl: './list-membre-groupe.component.scss'
})
export class ListMembreGroupeComponent {
  private readonly modalService = inject(NgbModal);

  membres$: Observable<MembreGroupe[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<MembreGroupe>>;

  constructor(public tableService: TableService<MembreGroupe>) {
    this.membres$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    this.tableService.setItems(this.getMockMembres(), 10);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;
    this.headers.forEach(header => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });
    this.tableService.sortColumn = column as keyof MembreGroupe;
    this.tableService.sortDirection = direction;
  }

  getStatutBadgeClass(statut: string): string {
    const classes = {
      'ACTIF': 'bg-success',
      'SUSPENDU': 'bg-warning',
      'SORTI': 'bg-secondary'
    };
    return classes[statut as keyof typeof classes] || 'bg-secondary';
  }

  getRoleBadgeClass(role: string): string {
    const classes = {
      'PRESIDENT': 'bg-primary',
      'SECRETAIRE': 'bg-info',
      'TRESORIER': 'bg-success',
      'MEMBRE': 'bg-secondary'
    };
    return classes[role as keyof typeof classes] || 'bg-secondary';
  }

  openAddMembreModal(): void {
    const modalRef = this.modalService.open(FormMembreGroupeComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        console.log('Nouveau membre ajouté', result);
      }
    });
  }

  openEditMembreModal(membre: MembreGroupe): void {
    const modalRef = this.modalService.open(FormMembreGroupeComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.membreData = { ...membre };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        console.log('Membre mis à jour', result);
      }
    });
  }

  deleteMembre(membre: MembreGroupe): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ce membre ?`)) {
      console.log('Membre supprimé:', membre);
    }
  }

  toggleMembreStatus(membre: MembreGroupe): void {
    const newStatus = membre.StatutMembre === 'ACTIF' ? 'SUSPENDU' : 'ACTIF';
    console.log('Changement statut membre:', membre.MembreId, '->', newStatus);
  }

  exportToExcel(): void {
    console.log('Export Excel des membres en cours...');
  }

  viewMembreDetails(membre: MembreGroupe): void {
    console.log('Détails du membre:', membre);
  }

  private getMockMembres(): MembreGroupe[] {
    return [
      {
        MembreId: '1',
        GroupeId: 'GRP001',
        CliId: 'CLI001',
        RoleDansGroupe: 'PRESIDENT',
        DateAdhesion: new Date('2023-01-15'),
        StatutMembre: 'ACTIF',
        PartSociale: 1500.50
      },
      {
        MembreId: '2',
        GroupeId: 'GRP001',
        CliId: 'CLI002',
        RoleDansGroupe: 'TRESORIER',
        DateAdhesion: new Date('2023-02-20'),
        StatutMembre: 'ACTIF',
        PartSociale: 1000.00
      }
    ];
  }

}
