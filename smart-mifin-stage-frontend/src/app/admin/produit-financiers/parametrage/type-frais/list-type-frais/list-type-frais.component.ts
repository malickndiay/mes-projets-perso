import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormTypeFraisComponent } from '../form-type-frais/form-type-frais.component';
import { RouterLink } from '@angular/router';

@Component({
selector: 'app-list-type-frais',
standalone: true,
imports: [
AsyncPipe,
CommonModule,
DatePipe,
DecimalPipe,
RouterLink,
FormsModule,
NgbDropdownModule,
TableHeaderComponent,
TableFooterComponent,
NgbdSortableHeader,
],
templateUrl: './list-type-frais.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListTypeFraisComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockTypesFrais(), 20);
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

getApplicableABadgeClass(applicableA: string): string {
const classes: { [key: string]: string } = {
'Crédit': 'bg-danger',
'Épargne': 'bg-info',
'Transaction': 'bg-primary',
};
return classes[applicableA] || 'bg-secondary';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormTypeFraisComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau type de frais ajouté', result);
}
});
}

openEditModal(frais: any): void {
const modalRef = this.modalService.open(FormTypeFraisComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...frais };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Type de frais mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormTypeFraisComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(frais: any): void {
console.log('Voir détails du frais:', frais);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockTypesFrais(): any[] {
return [
{
id: 10,
nom: 'Frais de Dossier (Origination)',
applicableA: 'Crédit',
baseCalcul: 'Pourcentage du capital',
compteComptable: '701000',
statut: 'Actif'
},
{
id: 11,
nom: 'Pénalité de Retard J+7',
applicableA: 'Crédit',
baseCalcul: 'Pourcentage du montant en retard',
compteComptable: '705000',
statut: 'Actif'
},
{
id: 12,
nom: 'Frais de Tenue de Compte',
applicableA: 'Épargne',
baseCalcul: 'Montant fixe',
compteComptable: '701500',
statut: 'Actif'
},
{
id: 13,
nom: 'Frais de Retrait Anticipé',
applicableA: 'Transaction',
baseCalcul: 'Pourcentage du capital',
compteComptable: '701100',
statut: 'En Révision'
}
]
}
}