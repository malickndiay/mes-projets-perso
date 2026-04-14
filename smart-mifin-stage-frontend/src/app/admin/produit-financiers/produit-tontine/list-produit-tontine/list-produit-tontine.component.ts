import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormProduitTontineComponent } from '../form-produit-tontine/form-produit-tontine.component';

@Component({
selector: 'app-list-produit-tontine',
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
templateUrl: './list-produit-tontine.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListProduitTontineComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockProduitsTontine(), 20);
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

getTypeTontineBadgeClass(type: string): string {
const classes: { [key: string]: string } = {
'Rotative': 'bg-info',
'Accumulative': 'bg-primary',
'Modernisée': 'bg-dark',
};
return classes[type] || 'bg-secondary';
}

openAddProductModal(size?: any): void {
const modalRef = this.modalService.open(FormProduitTontineComponent, { size: size ?? 'xl', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau produit Tontine ajouté', result);
}
});
}

openEditProductModal(produit: any): void {
const modalRef = this.modalService.open(FormProduitTontineComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.productData = { ...produit };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Produit Tontine mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormProduitTontineComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewProduct(produit: any): void {
console.log('Voir détails du produit:', produit);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockProduitsTontine(): any[] {
return [
{
id: 'TON01',
codeProduit: 'TONT-HEBDO',
nomProduit: 'Tontine Hebdomadaire Simple',
statut: 'Actif',
typeTontine: 'Rotative',
frequenceCotisation: 'Hebdomadaire',
montantCotisation: 5000,
nombreMaxMembres: 20,
nombreTours: 20,
reunionObligatoire: true,
gestionTours: true,
fraisGestionID: 15
},
{
id: 'TON02',
codeProduit: 'EPG-GR-PRJ',
nomProduit: 'Épargne Groupe Projet Accumulative',
statut: 'Actif',
typeTontine: 'Accumulative',
frequenceCotisation: 'Mensuel',
montantCotisation: 20000,
nombreMaxMembres: 5,
nombreTours: 12,
reunionObligatoire: false,
gestionTours: false,
fraisGestionID: 12
},
{
id: 'TON03',
codeProduit: 'TONT-MOD-CRD',
nomProduit: 'Tontine Modernisée (Crédit inclus)',
statut: 'En Révision',
typeTontine: 'Modernisée',
frequenceCotisation: 'Mensuel',
montantCotisation: 100000,
nombreMaxMembres: 10,
nombreTours: 10,
reunionObligatoire: true,
gestionTours: true,
fraisGestionID: 15
}
]
}
}