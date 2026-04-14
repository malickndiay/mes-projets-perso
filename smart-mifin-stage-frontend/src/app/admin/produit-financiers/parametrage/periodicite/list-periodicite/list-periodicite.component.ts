import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormPeriodiciteComponent } from '../form-periodicite/form-periodicite.component';

@Component({
selector: 'app-list-periodicite',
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
templateUrl: './list-periodicite.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListPeriodiciteComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockPeriodicites(), 20);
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
'Inactif': 'bg-secondary',
'En Révision': 'bg-warning',
};
return classes[statut] || 'bg-secondary';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormPeriodiciteComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouvelle périodicité ajoutée', result);
}
});
}

openEditModal(periodicite: any): void {
const modalRef = this.modalService.open(FormPeriodiciteComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...periodicite };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Périodicité mise à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormPeriodiciteComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(periodicite: any): void {
console.log('Voir détails de la périodicité:', periodicite);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockPeriodicites(): any[] {
return [
{
id: 1,
nom: 'Mensuelle',
code: 'MEN',
description: 'Remboursement ou capitalisation une fois par mois.',
joursReference: 30,
statut: 'Actif'
},
{
id: 2,
nom: 'Hebdomadaire',
code: 'HEB',
description: 'Remboursement ou capitalisation une fois par semaine.',
joursReference: 7,
statut: 'Actif'
},
{
id: 3,
nom: 'Bi-mensuelle',
code: 'BIM',
description: 'Remboursement deux fois par mois (par exemple, le 15 et le 30).',
joursReference: 15,
statut: 'Actif'
},
{
id: 4,
nom: 'Trimestrielle',
code: 'TRI',
description: 'Remboursement ou capitalisation tous les trois mois.',
joursReference: 90,
statut: 'Actif'
},
{
id: 5,
nom: 'In Fine',
code: 'INF',
description: 'Remboursement total (capital et intérêts) en une seule fois à la fin de la période.',
joursReference: 0,
statut: 'Actif'
},
{
id: 6,
nom: 'Saisonnier',
code: 'SAI',
description: 'Remboursement aligné sur les cycles de récolte ou d\'activité (utilisé principalement pour les crédits agricoles).',
joursReference: 180,
statut: 'En Révision'
}
]
}
}