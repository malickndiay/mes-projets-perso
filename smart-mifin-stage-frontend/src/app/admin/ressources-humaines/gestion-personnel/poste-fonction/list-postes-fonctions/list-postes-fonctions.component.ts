import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormPostesFonctionsComponent } from '../form-postes-fonctions/form-postes-fonctions.component';

@Component({
selector: 'app-list-postes-fonctions',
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
templateUrl: './list-postes-fonctions.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListPostesFonctionsComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockPostes(), 20);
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

getDelegationBadgeClass(delegation: number): string {
if (delegation >= 10000000) return 'bg-danger';
if (delegation >= 1000000) return 'bg-warning';
if (delegation > 0) return 'bg-primary';
return 'bg-secondary';
}

getHierarchyColor(niveau: number): string {
if (niveau >= 9) return 'text-danger';
if (niveau >= 7) return 'text-warning';
return 'text-primary';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormPostesFonctionsComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau poste ajouté', result);
}
});
}

openEditModal(poste: any): void {
const modalRef = this.modalService.open(FormPostesFonctionsComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...poste };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Poste mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormPostesFonctionsComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(poste: any): void {
console.log('Voir détails du poste:', poste);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockPostes(): any[] {
return [
{ id: 1, code: 'AC-01', nom: 'Agent de Crédit Junior', niveauHierarchique: 3, agenceRattachement: true, delegationCreditMax: 500000 },
{ id: 2, code: 'CA-01', nom: 'Chef d\'Agence', niveauHierarchique: 5, agenceRattachement: true, delegationCreditMax: 5000000 },
{ id: 3, code: 'DG-01', nom: 'Directeur Général', niveauHierarchique: 9, agenceRattachement: false, delegationCreditMax: 999999999 },
{ id: 4, code: 'CON-01', nom: 'Responsable Conformité', niveauHierarchique: 7, agenceRattachement: false, delegationCreditMax: 0 }
]
}
}