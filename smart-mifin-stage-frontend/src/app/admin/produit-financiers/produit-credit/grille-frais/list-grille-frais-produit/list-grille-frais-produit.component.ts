import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormGrilleFraisProduitComponent } from '../form-grille-frais-produit/form-grille-frais-produit.component';

@Component({
selector: 'app-list-grille-frais-produit',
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
templateUrl: './list-grille-frais-produit.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListGrilleFraisProduitComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockGrilleFrais(), 20);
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

getStatutBadgeClass(valeur: any): string {
if (valeur) return 'bg-primary';
return 'bg-secondary';
}

getTauxMontantDisplay(frais: any): string {
if (frais.montantFixe) {
return `${frais.montantFixe.toLocaleString()} FCFA (Fixe)`;
}
if (frais.pourcentage) {
return `${frais.pourcentage} %`;
}
return 'Inconnu';
}

getMockGrilleFrais(): any[] {
return [
{
id: 'GFP01',
prdId: 'P001',
nomProduit: 'Crédit Agricole',
tfcId: 10,
nomFrais: 'Frais de Dossier',
montantFixe: 5000,
pourcentage: undefined,
minimumApplique: 5000,
maximumApplique: 25000,
dateEntreeEnVigueur: new Date('2023-01-01')
},
{
id: 'GFP02',
prdId: 'P001',
nomProduit: 'Crédit Agricole',
tfcId: 11,
nomFrais: 'Pénalité de Retard J+7',
montantFixe: undefined,
pourcentage: 5.0,
minimumApplique: 1000,
maximumApplique: undefined,
dateEntreeEnVigueur: new Date('2023-01-01')
},
{
id: 'GFP03',
prdId: 'P002',
nomProduit: 'Compte Épargne Basique',
tfcId: 12,
nomFrais: 'Frais de Tenue',
montantFixe: 1000,
pourcentage: undefined,
minimumApplique: undefined,
maximumApplique: undefined,
dateEntreeEnVigueur: new Date('2023-01-01')
},
{
id: 'GFP04',
prdId: 'P004',
nomProduit: 'DAT 6 Mois',
tfcId: 13,
nomFrais: 'Frais de Retrait Anticipé',
montantFixe: undefined,
pourcentage: 3.0,
minimumApplique: undefined,
maximumApplique: undefined,
dateEntreeEnVigueur: new Date('2024-01-01')
}
]
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormGrilleFraisProduitComponent, { size: size ?? 'xl', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau mappage de frais ajouté', result);
}
});
}

openEditModal(frais: any): void {
const modalRef = this.modalService.open(FormGrilleFraisProduitComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...frais };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Mappage de frais mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormGrilleFraisProduitComponent, { size: 'lg', backdrop: 'static' });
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
}