import {Component, inject, QueryList, ViewChildren} from '@angular/core';
import {AsyncPipe, CommonModule, DatePipe} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgbDropdownModule, NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {NgbdSortableHeader, SortEvent} from "@core/directive/sortable.directive";
import {TableFooterComponent} from "@component/table/table-footer/table-footer.component";
import {TableHeaderComponent} from "@component/table/table-header/table-header.component";
import {Observable} from "rxjs";
import {TableService} from "@core/service/table.service";
import {
  FormGroupesolidariteComponent
} from "@/app/admin/gestion-clients/grouppesolidarite/form-groupesolidarite/form-groupesolidarite.component";

export interface GroupeSolidaire {
  GroupeId: string;
  NomGroupe: string;
  DateCreation: Date;
  ResponsableGroupe: string;
  NombreMembres?: number;
  StatutGroupe: 'ACTIF' | 'INACTIF' | 'EN_ATTENTE_VALIDATION';
  ZoneIntervention?: string;
  Commentaires?: string;
}

@Component({
  selector: 'app-list-groupesolidarite',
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
  templateUrl: './list-groupesolidarite.component.html',
  styleUrl: './list-groupesolidarite.component.scss'
})
export class ListGroupesolidariteComponent {
  private readonly modalService = inject(NgbModal);

  groupes$: Observable<GroupeSolidaire[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<GroupeSolidaire>>;

  constructor(public tableService: TableService<GroupeSolidaire>) {
    this.groupes$ = this.tableService.items$;
    this.total$ = this.tableService.total$;
  }

  ngOnInit(): void {
    // Initialiser le service avec les données mockées
    this.tableService.setItems(this.getMockGroupes(), 10);
  }

  onSort(event: SortEvent<any>) {
    const { column, direction } = event;

    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });

    this.tableService.sortColumn = column as keyof GroupeSolidaire;
    this.tableService.sortDirection = direction;
  }

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'ACTIF': 'bg-success',
      'INACTIF': 'bg-secondary',
      'EN_ATTENTE_VALIDATION': 'bg-warning'
    };
    return classes[statut] || 'bg-secondary';
  }

  openAddGroupeModal(): void {
    const modalRef = this.modalService.open(FormGroupesolidariteComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.result.then((result) => {
      if (result) {
        // Logique pour ajouter le nouveau groupe
        console.log('Nouveau groupe solidaire ajouté', result);
      }
    });
  }

  openEditGroupeModal(groupe: GroupeSolidaire): void {
    const modalRef = this.modalService.open(FormGroupesolidariteComponent, {
      size: 'lg',
      backdrop: 'static'
    });
    modalRef.componentInstance.groupeData = { ...groupe };
    modalRef.componentInstance.isEditMode = true;
    modalRef.result.then((result) => {
      if (result) {
        // Logique pour mettre à jour le groupe
        console.log('Groupe solidaire mis à jour', result);
      }
    });
  }

  deleteGroupe(groupe: GroupeSolidaire): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le groupe "${groupe.NomGroupe}" ?`)) {
      console.log('Groupe supprimé:', groupe);
    }
  }

  toggleGroupeStatus(groupe: GroupeSolidaire): void {
    console.log('Changement statut groupe:', groupe.NomGroupe);
  }

  exportToExcel(): void {
    console.log('Export Excel des groupes solidaires en cours...');
  }

  viewGroupeDetails(groupe: GroupeSolidaire): void {
    console.log('Détails du groupe:', groupe);
  }

  // --- Données Mockées ---
  private getMockGroupes(): GroupeSolidaire[] {
    return [
      {
        GroupeId: 'GRP001',
        NomGroupe: 'Tontine des Femmes de Dakar',
        DateCreation: new Date('2023-01-15'),
        ResponsableGroupe: 'Aminata DIOP',
        NombreMembres: 25,
        StatutGroupe: 'ACTIF',
        ZoneIntervention: 'Dakar Plateau',
        Commentaires: 'Groupe très actif dans le commerce informel'
      },
      {
        GroupeId: 'GRP002',
        NomGroupe: 'Coopérative Agricole de Thiès',
        DateCreation: new Date('2023-02-20'),
        ResponsableGroupe: 'Moussa SARR',
        NombreMembres: 45,
        StatutGroupe: 'ACTIF',
        ZoneIntervention: 'Thiès et environs',
        Commentaires: 'Spécialisée dans la culture maraîchère'
      },
      {
        GroupeId: 'GRP003',
        NomGroupe: 'Association des Jeunes Entrepreneurs',
        DateCreation: new Date('2023-03-10'),
        ResponsableGroupe: 'Ibrahima FALL',
        NombreMembres: 32,
        StatutGroupe: 'ACTIF',
        ZoneIntervention: 'Saint-Louis',
        Commentaires: 'Encadrement des jeunes entrepreneurs'
      },
      {
        GroupeId: 'GRP004',
        NomGroupe: 'GIE des Artisans de Ziguinchor',
        DateCreation: new Date('2023-04-12'),
        ResponsableGroupe: 'Fatou NDIAYE',
        NombreMembres: 18,
        StatutGroupe: 'EN_ATTENTE_VALIDATION',
        ZoneIntervention: 'Ziguinchor',
        Commentaires: 'En attente de validation des documents'
      },
      {
        GroupeId: 'GRP005',
        NomGroupe: 'Union des Femmes Rurales',
        DateCreation: new Date('2023-05-18'),
        ResponsableGroupe: 'Mariama SY',
        NombreMembres: 60,
        StatutGroupe: 'ACTIF',
        ZoneIntervention: 'Kaolack',
        Commentaires: 'Regroupement de femmes rurales pour le microcrédit'
      },
      {
        GroupeId: 'GRP006',
        NomGroupe: 'Groupement des Pêcheurs',
        DateCreation: new Date('2023-06-22'),
        ResponsableGroupe: 'Ousmane GUEYE',
        NombreMembres: 28,
        StatutGroupe: 'ACTIF',
        ZoneIntervention: 'Mbour',
        Commentaires: 'Pêche artisanale et transformation'
      },
      {
        GroupeId: 'GRP007',
        NomGroupe: 'Coopérative d\'Épargne et de Crédit',
        DateCreation: new Date('2023-07-30'),
        ResponsableGroupe: 'Khadim BA',
        NombreMembres: 75,
        StatutGroupe: 'ACTIF',
        ZoneIntervention: 'Diourbel',
        Commentaires: 'Gestion de tontine et crédit rotatif'
      },
      {
        GroupeId: 'GRP008',
        NomGroupe: 'Association des Transporteurs',
        DateCreation: new Date('2023-08-15'),
        ResponsableGroupe: 'Abdoulaye TRAORE',
        NombreMembres: 22,
        StatutGroupe: 'INACTIF',
        ZoneIntervention: 'Touba',
        Commentaires: 'Groupe suspendu temporairement'
      },
      {
        GroupeId: 'GRP009',
        NomGroupe: 'Collectif des Commerçantes',
        DateCreation: new Date('2023-09-05'),
        ResponsableGroupe: 'Aissatou DIALLO',
        NombreMembres: 35,
        StatutGroupe: 'ACTIF',
        ZoneIntervention: 'Rufisque',
        Commentaires: 'Commerce de détail et gros'
      },
      {
        GroupeId: 'GRP010',
        NomGroupe: 'Union des Jeunes Agriculteurs',
        DateCreation: new Date('2023-10-18'),
        ResponsableGroupe: 'Mamadou KANE',
        NombreMembres: 40,
        StatutGroupe: 'EN_ATTENTE_VALIDATION',
        ZoneIntervention: 'Tambacounda',
        Commentaires: 'Agriculture biologique et durable'
      }
    ];
  }

}
