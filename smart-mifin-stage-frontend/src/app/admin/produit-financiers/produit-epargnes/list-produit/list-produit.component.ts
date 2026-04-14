import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, QueryList, ViewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbDropdownModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { FormProduitComponent } from '../form-produit/form-produit.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-produit',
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
  templateUrl: './list-produit.component.html',
  providers: [TableService, DecimalPipe],
    standalone: true, // Ajoutez ceci explicitement

  styleUrl: './list-produit.component.scss'
})
export class ListProduitComponent  implements OnInit {
  private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockProduitsEpargne(), 20);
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
if (taux >= 4.0) return 'bg-info';
if (taux >= 3.0) return 'bg-primary';
return 'bg-secondary';
}

openAddProductModal(size?: any): void {
const modalRef = this.modalService.open(FormProduitComponent, { size: size ?? 'xl', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau produit épargne ajouté', result);
}
});
}

openEditProductModal(produit: any): void {
const modalRef = this.modalService.open(FormProduitComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.productData = { ...produit };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Produit épargne mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormProduitComponent, { size: 'lg', backdrop: 'static' });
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

private getMockProduitsEpargne(): any[] {
return [
{
id: 'EPG01',
codeProduit: 'EPG-LIBRE',
nomProduit: 'Compte Épargne Basique',
soldeOuvertureMin: 5000,
soldeMinRemunere: 10000,
plafondDepotMax: 50000000,
tauxAnnuel: 3.5,
typeInterets: 'Taux fixe',
periodeCapitalisation: 'Annuelle',
supportPhysique: 'Livret',
epargneForceeRequise: false,
gestionOppositions: true,
fiscaliteApplicable: true,
statut: 'Actif'
},
{
id: 'EPG02',
codeProduit: 'EPG-JEUNE',
nomProduit: 'Micro-Épargne Jeune',
soldeOuvertureMin: 0,
soldeMinRemunere: 0,
plafondDepotMax: 1000000,
tauxAnnuel: 2.0,
typeInterets: 'Taux fixe',
periodeCapitalisation: 'Semestrielle',
supportPhysique: 'Carte',
epargneForceeRequise: false,
gestionOppositions: false,
fiscaliteApplicable: false,
statut: 'Actif'
},
{
id: 'EPG03',
codeProduit: 'EPG-BLQ',
nomProduit: 'Épargne Sécurité (Bloqué)',
soldeOuvertureMin: 50000,
soldeMinRemunere: 50000,
plafondDepotMax: 100000000,
tauxAnnuel: 4.0,
typeInterets: 'Taux progressif',
periodeCapitalisation: 'Trimestrielle',
supportPhysique: 'Livret',
epargneForceeRequise: true,
gestionOppositions: true,
fiscaliteApplicable: true,
statut: 'Actif'
},
{
id: 'EPG04',
codeProduit: 'EPG-GROUPE',
nomProduit: 'Épargne Solidaire',
soldeOuvertureMin: 10000,
soldeMinRemunere: 50000,
plafondDepotMax: null,
tauxAnnuel: 3.0,
typeInterets: 'Taux fixe',
periodeCapitalisation: 'Mensuelle',
supportPhysique: 'Livret',
epargneForceeRequise: false,
gestionOppositions: true,
fiscaliteApplicable: false,
statut: 'Inactif'
}
]
}

}
