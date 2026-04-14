import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormComposantesPaieComponent } from '../form-composantes-paie/form-composantes-paie.component';

@Component({
selector: 'app-list-composantes-paie',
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
templateUrl: './list-composantes-paie.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListComposantesPaieComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockComposantes(), 20);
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

getTypeBadgeClass(type: string): string {
const classes: { [key: string]: string } = {
'Gain': 'bg-success',
'Retenue': 'bg-danger',
'Charge Patronale': 'bg-warning',
};
return classes[type] || 'bg-secondary';
}

getBaseCalculBadgeClass(base: string): string {
const classes: { [key: string]: string } = {
'Montant fixe': 'bg-primary',
'Pourcentage du Salaire de Base': 'bg-info',
'Formule': 'bg-warning',
};
return classes[base] || 'bg-secondary';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormComposantesPaieComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouvelle composante de paie ajoutée', result);
}
});
}

openEditModal(composante: any): void {
const modalRef = this.modalService.open(FormComposantesPaieComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...composante };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Composante de paie mise à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormComposantesPaieComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(composante: any): void {
console.log('Voir détails de la composante:', composante);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockComposantes(): any[] {
return [
{
id: 10,
nom: 'Salaire de Base',
type: 'Gain',
baseCalcul: 'Montant fixe',
compteComptableId: 641000,
nomCompteComptable: 'Salaires de Base (Charge)',
periodicite: 'Mensuel'
},
{
id: 20,
nom: 'Prime de Performance',
type: 'Gain',
baseCalcul: 'Formule',
compteComptableId: 642000,
nomCompteComptable: 'Primes et Commissions (Charge)',
periodicite: 'Mensuel'
},
{
id: 30,
nom: 'Retenue Charges Sociales',
type: 'Retenue',
baseCalcul: 'Pourcentage du Salaire de Base',
compteComptableId: 431000,
nomCompteComptable: 'Dettes Sociales (Passif)',
periodicite: 'Mensuel'
},
{
id: 40,
nom: 'Impôt sur le Revenu',
type: 'Retenue',
baseCalcul: 'Formule',
compteComptableId: 445000,
nomCompteComptable: 'Impôts à Payer (Passif)',
periodicite: 'Mensuel'
}
];
}
}