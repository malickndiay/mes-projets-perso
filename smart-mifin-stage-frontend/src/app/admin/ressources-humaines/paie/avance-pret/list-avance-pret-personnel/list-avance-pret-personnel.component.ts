import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormAvancePretPersonnelComponent } from '../form-avance-pret-personnel/form-avance-pret-personnel.component';

@Component({
selector: 'app-list-avance-pret-personnel',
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
templateUrl: './list-avance-pret-personnel.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListAvancePretPersonnelComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockAvances(), 20);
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
'Actif': 'bg-primary',
'Soldé': 'bg-success',
'Radié': 'bg-danger',
};
return classes[statut] || 'bg-secondary';
}

getMontantRestantClass(solde: number): string {
return solde > 0 ? 'text-danger' : 'text-success';
}

getRatioRemboursement(initial: number, restant: number): number {
if (initial === 0) return 0;
return ((initial - restant) / initial) * 100;
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormAvancePretPersonnelComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouvelle avance/prêt personnel enregistrée', result);
}
});
}

openEditModal(avance: any): void {
const modalRef = this.modalService.open(FormAvancePretPersonnelComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...avance };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Avance/prêt personnel mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormAvancePretPersonnelComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(avance: any): void {
console.log('Voir détails de l\'avance/prêt:', avance);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockAvances(): any[] {
return [
{
id: 'AP001',
perId: 'AG001',
nomEmploye: 'SARR',
appDateOctroi: new Date('2024-05-01'),
appMontantInitial: 50000,
appSoldeRestant: 40000,
appType: 'Avance sur Salaire',
appNbreEcheances: 5,
appMontantMensuel: 10000,
appCompteComptable: '462000',
appStatut: 'Actif'
},
{
id: 'AP002',
perId: 'AG002',
nomEmploye: 'DIOP',
appDateOctroi: new Date('2023-01-15'),
appMontantInitial: 1000000,
appSoldeRestant: 450000,
appType: 'Prêt Social',
appNbreEcheances: 20,
appMontantMensuel: 50000,
appCompteComptable: '462000',
appStatut: 'Actif'
},
{
id: 'AP003',
perId: 'AG003',
nomEmploye: 'ZAMBO',
appDateOctroi: new Date('2022-10-01'),
appMontantInitial: 200000,
appSoldeRestant: 0,
appType: 'Avance sur Salaire',
appNbreEcheances: 10,
appMontantMensuel: 20000,
appCompteComptable: '462000',
appStatut: 'Soldé'
}
]
}
}