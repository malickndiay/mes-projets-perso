import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormCongesAbsencesComponent } from '../form-conges-absences/form-conges-absences.component';

@Component({
selector: 'app-list-conges-absences',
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
templateUrl: './list-conges-absences.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListCongesAbsencesComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockConges(), 20);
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
'Approuvé': 'bg-success',
'Soumis': 'bg-info',
'Refusé': 'bg-danger',
'Annulé': 'bg-secondary',
};
return classes[statut] || 'bg-secondary';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormCongesAbsencesComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouvelle demande de congé soumise', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormCongesAbsencesComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(conge: any): void {
const modalRef = this.modalService.open(FormCongesAbsencesComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...conge };
modalRef.componentInstance.isEditMode = true; // Utilisé pour consultation/approbation
modalRef.result.then((result) => {
if (result) {
console.log('Demande de congé traitée (Approbation/Refus)', result);
}
});
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockConges(): any[] {
return [
{
id: 'CG001',
perId: 'AG001',
nomEmploye: 'SARR',
typCgeId: 1,
nomTypeConge: 'Congé Annuel',
cgaDateDebut: new Date('2024-08-01'),
cgaDateFin: new Date('2024-08-19'),
cgaNombreJours: 15,
cgaSoldeDisponible: 22,
cgaStatut: 'Approuvé',
cgaUtilisateurApprobateur: 502
},
{
id: 'CG002',
perId: 'AG002',
nomEmploye: 'DIOP',
typCgeId: 3,
nomTypeConge: 'Maladie',
cgaDateDebut: new Date('2024-06-20'),
cgaDateFin: new Date('2024-06-22'),
cgaNombreJours: 3,
cgaSoldeDisponible: 10,
cgaStatut: 'Soumis',
cgaUtilisateurApprobateur: undefined
},
{
id: 'CG003',
perId: 'AG005',
nomEmploye: 'NDONG',
typCgeId: 2,
nomTypeConge: 'Congé Exceptionnel',
cgaDateDebut: new Date('2024-07-05'),
cgaDateFin: new Date('2024-07-06'),
cgaNombreJours: 2,
cgaSoldeDisponible: 5,
cgaStatut: 'Refusé',
cgaUtilisateurApprobateur: 502
}
]
}
}