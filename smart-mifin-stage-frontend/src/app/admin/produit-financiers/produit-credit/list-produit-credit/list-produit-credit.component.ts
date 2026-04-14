import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormProduitCreditComponent } from '../form-produit-credit/form-produit-credit.component';
import { RouterLink } from '@angular/router';

@Component({
selector: 'app-list-produit-credit',
standalone: true,
imports: [
AsyncPipe,
CommonModule,
DatePipe,  
DecimalPipe,
FormsModule,
RouterLink,
NgbDropdownModule,
TableHeaderComponent,
TableFooterComponent,
NgbdSortableHeader,
],
templateUrl: './list-produit-credit.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListProduitCreditComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockProduitsCredit(), 20);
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

getTauxBadgeClass(taux: number): string {
if (taux >= 20.0) return 'bg-danger';
if (taux >= 15.0) return 'bg-warning';
if (taux >= 10.0) return 'bg-primary';
return 'bg-info';
}

openAddProductModal(size?: any): void {
const modalRef = this.modalService.open(FormProduitCreditComponent, { size: size ?? 'xl', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau produit crédit ajouté', result);
}
});
}

openEditProductModal(produit: any): void {
const modalRef = this.modalService.open(FormProduitCreditComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.productData = { ...produit };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Produit crédit mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormProduitCreditComponent, { size: 'lg', backdrop: 'static' });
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

private getMockProduitsCredit(): any[] {
return [
{
id: 'CRD01',
codeProduit: 'CRD-AGRI',
nomProduit: 'Crédit Agricole Saisonni er',
statut: 'Actif',
montantMin: 50000,
montantMax: 5000000,
plafondReglementaireMax: 10000000,
dureeMinMois: 6,
dureeMaxMois: 36,
periodiciteRemboursement: 'Saisonnier',
typeAmortissement: 'Saisonnier',
tauxAnnuel: 12.0,
verificationUsure: true,
assuranceObligatoire: true,
garantieMinimale: 'Caution Solidaire (Groupe)',
consultationBicReq: true
},
{
id: 'CRD02',
codeProduit: 'CRD-TONT',
nomProduit: 'Crédit Groupe Tontine',
statut: 'Actif',
montantMin: 100000,
montantMax: 2500000,
plafondReglementaireMax: 5000000,
dureeMinMois: 3,
dureeMaxMois: 12,
periodiciteRemboursement: 'Mensuelle',
typeAmortissement: 'Annuités constantes',
tauxAnnuel: 18.0,
verificationUsure: true,
assuranceObligatoire: true,
garantieMinimale: 'Dépôt de Garantie + Caution',
consultationBicReq: true
},
{
id: 'CRD03',
codeProduit: 'NANO-DIG',
nomProduit: 'Nano-crédit Digital',
statut: 'En Révision',
montantMin: 5000,
montantMax: 50000,
plafondReglementaireMax: 500000,
dureeMinMois: 1,
dureeMaxMois: 1,
periodiciteRemboursement: 'In Fine',
typeAmortissement: 'In Fine',
tauxAnnuel: 24.0,
verificationUsure: false,
assuranceObligatoire: false,
garantieMinimale: 'AUCUNE',
consultationBicReq: false
},
{
id: 'CRD04',
codeProduit: 'CRD-PME',
nomProduit: 'Crédit Investissement PME',
statut: 'Inactif',
montantMin: 1000000,
montantMax: 50000000,
plafondReglementaireMax: 50000000,
dureeMinMois: 12,
dureeMaxMois: 60,
periodiciteRemboursement: 'Trimestrielle',
typeAmortissement: 'Amortissement constant',
tauxAnnuel: 10.5,
verificationUsure: true,
assuranceObligatoire: true,
garantieMinimale: 'Hypothèque ou Nantissement élevé',
consultationBicReq: true
}
]
}
}