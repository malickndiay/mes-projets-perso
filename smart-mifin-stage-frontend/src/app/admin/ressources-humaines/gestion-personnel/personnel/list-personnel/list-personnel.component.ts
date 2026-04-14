import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormPersonnelComponent } from '../form-personnel/form-personnel.component';

@Component({
selector: 'app-list-personnel',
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
templateUrl: './list-personnel.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListPersonnelComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockPersonnel(), 20);
}

onSort(event: SortEvent<any>) {
const { column, direction } = event;
this.headers.forEach((header) => {
if (header.sortable !== column) {
header.direction = '';
}
});
this.tableService.sortColumn = column as keyof any;
this.tableService.sortDirection = direction;
}

getStatutBadgeClass(statut: string): string {
const classes: { [key: string]: string } = {
'Actif': 'bg-success',
'Congé': 'bg-info',
'Démissionnaire': 'bg-warning',
'Licencié': 'bg-danger',
};
return classes[statut] || 'bg-secondary';
}

getLBCFTStatus(date: Date | undefined): string {
if (!date) return 'bg-danger';
// Simuler la validité si la formation est postérieure aux 12 derniers mois (ou autre règle interne)
const sixMonthsAgo = new Date();
sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6); 

return date > sixMonthsAgo ? 'bg-success' : 'bg-warning';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormPersonnelComponent, { size: size ?? 'xl', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouvel employé enregistré', result);
}
});
}

openEditModal(personnel: any): void {
const modalRef = this.modalService.open(FormPersonnelComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...personnel };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Fiche personnel mise à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormPersonnelComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(personnel: any): void {
console.log('Voir détails du personnel:', personnel);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockPersonnel(): any[] {
return [
{
id: 'AG001',
posId: 1,
nomPoste: 'Agent de Crédit Junior',
typCtrId: 1,
nomTypeContrat: 'CDI',
nom: 'SARR',
prenom: 'Amadou',
dateNaissance: new Date('1990-10-10'),
numeroCni: '19010101500',
dateEmbauche: new Date('2023-10-01'),
dateFinContrat: undefined,
salaireBase: 150000,
agenceRattachementId: 3,
nomAgence: 'Agence Rurale Nord',
emailPro: 'amadou.sarr@imf.sn',
statut: 'Actif',
lbcftFormationDate: new Date('2024-01-10'),
pepStatut: false,
roleSysteme: 'Agent de Crédit'
},
{
id: 'AG002',
posId: 2,
nomPoste: 'Chef d\'Agence',
typCtrId: 1,
nomTypeContrat: 'CDI',
nom: 'DIOP',
prenom: 'Mamadou',
dateNaissance: new Date('1980-05-15'),
numeroCni: '18005150010',
dateEmbauche: new Date('2020-01-15'),
dateFinContrat: undefined,
salaireBase: 500000,
agenceRattachementId: 1,
nomAgence: 'Siège Central Dakar',
emailPro: 'mamadou.diop@imf.sn',
statut: 'Actif',
lbcftFormationDate: new Date('2023-09-01'),
pepStatut: false,
roleSysteme: 'Manager Agence'
},
{
id: 'AG003',
posId: 4,
nomPoste: 'Responsable Conformité',
typCtrId: 2,
nomTypeContrat: 'CDD',
nom: 'ZAMBO',
prenom: 'Fatou',
dateNaissance: new Date('1988-03-20'),
numeroCni: '18803200020',
dateEmbauche: new Date('2022-05-20'),
dateFinContrat: new Date('2025-05-20'),
salaireBase: 800000,
agenceRattachementId: 1,
nomAgence: 'Siège Central Dakar',
statut: 'Actif',
emailPro: 'fatou.zambo@imf.sn',
lbcftFormationDate: new Date('2024-05-01'),
pepStatut: true,
roleSysteme: 'Administrateur Conformité'
}
];
}
}