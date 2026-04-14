import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormPrimeCommissionCalculComponent } from '../form-prime-commission/form-prime-commission.component';

@Component({
selector: 'app-list-prime-commission-calcul',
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
templateUrl: './list-prime-commission.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListPrimeCommissionCalculComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockPrimes(), 20);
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

getFipStatutClass(fipId: string | undefined): string {
return fipId ? 'bg-success' : 'bg-warning';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormPrimeCommissionCalculComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau calcul de prime enregistré', result);
}
});
}

openEditModal(prime: any): void {
const modalRef = this.modalService.open(FormPrimeCommissionCalculComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...prime };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Calcul de prime mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormPrimeCommissionCalculComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(prime: any): void {
console.log('Voir détails du calcul de prime:', prime);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockPrimes(): any[] {
return [
{
id: 'P001',
perId: 'AG001',
nomEmploye: 'SARR',
priPeriode: new Date('2024-06-01'),
priMontantTotal: 20000,
priElementDeclencheur: 'Taux de Recouvrement (PAR) > 95%',
priDatePaiement: new Date('2024-07-05'),
priCompteComptable: 642000,
fipId: 'FP001'
},
{
id: 'P002',
perId: 'AG002',
nomEmploye: 'DIOP',
priPeriode: new Date('2024-06-01'),
priMontantTotal: 50000,
priElementDeclencheur: '12 Nouveaux Clients (Cible 10)',
priDatePaiement: new Date('2024-07-05'),
priCompteComptable: 642000,
fipId: 'FP002'
}
];
}
}