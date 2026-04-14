import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormObjectifsAgentComponent } from '../form-objectifs-agent/form-objectifs-agent.component';

@Component({
selector: 'app-list-objectifs-agent',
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
templateUrl: './list-objectifs-agent.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListObjectifsAgentComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockObjectifs(), 20);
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

getAtteinteBadgeClass(pourcentage: number): string {
// Cible = 1.0 (100%)
if (pourcentage >= 1.0) return 'bg-success';
if (pourcentage >= 0.8) return 'bg-warning';
return 'bg-danger';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormObjectifsAgentComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouvel objectif assigné', result);
}
});
}

openEditModal(objectif: any): void {
const modalRef = this.modalService.open(FormObjectifsAgentComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...objectif };
modalRef.componentInstance.isEditMode = true; // Utilisé pour consulter/valider
modalRef.result.then((result) => {
if (result) {
console.log('Objectif mis à jour/validé', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormObjectifsAgentComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockObjectifs(): any[] {
return [
{
id: 'O001',
perId: 'AG001',
nomEmploye: 'SARR',
objPeriode: new Date('2024-06-01'),
objType: 'Encours de Crédit',
objValeurCible: 20000000,
objValeurRealisee: 18000000,
objPourcentageAtteinte: 0.90,
objPrimeAssociee: 0,
objDateValidation: new Date('2024-07-05')
},
{
id: 'O002',
perId: 'AG001',
nomEmploye: 'SARR',
objPeriode: new Date('2024-06-01'),
objType: 'Taux de Recouvrement (PAR)',
objValeurCible: 0.95,
objValeurRealisee: 0.98,
objPourcentageAtteinte: 1.03,
objPrimeAssociee: 20000,
objDateValidation: new Date('2024-07-05')
},
{
id: 'O003',
perId: 'AG002',
nomEmploye: 'DIOP',
objPeriode: new Date('2024-06-01'),
objType: 'Nombre de Nouveaux Clients',
objValeurCible: 10,
objValeurRealisee: 12,
objPourcentageAtteinte: 1.20,
objPrimeAssociee: 50000,
objDateValidation: new Date('2024-07-05')
}
]
}
}