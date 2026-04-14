import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormModeleTauxComponent } from '../form-modele-taux/form-modele-taux.component';
import { RouterLink } from '@angular/router';

@Component({
selector: 'app-list-modele-taux',
standalone: true,
imports: [
AsyncPipe,
CommonModule,
DatePipe,
RouterLink,
DecimalPipe,
FormsModule,
NgbDropdownModule,
TableHeaderComponent,
TableFooterComponent,
NgbdSortableHeader,
],
templateUrl: './list-modele-taux.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListModeleTauxComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockModelesTaux(), 20);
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

getTypeTauxBadgeClass(typeTaux: string): string {
const classes: { [key: string]: string } = {
'Fixe': 'bg-info',
'Variable': 'bg-primary',
'Progressif': 'bg-dark',
};
return classes[typeTaux] || 'bg-secondary';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormModeleTauxComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau modèle de taux ajouté', result);
}
});
}

openEditModal(modele: any): void {
const modalRef = this.modalService.open(FormModeleTauxComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...modele };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Modèle de taux mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormModeleTauxComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(modele: any): void {
console.log('Voir détails du modèle:', modele);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockModelesTaux(): any[] {
return [
{
id: 1,
code: 'TX-CRD-FIXE-S',
nom: 'Taux Crédit Standard Fixe Simple (Base 360)',
typeTaux: 'Fixe',
periodicite: 'Annuel',
baseCalcul: 'Base 360',
methodeCalcul: 'Simple',
tauxMaxApplicable: 30.0,
tauxMinApplicable: 5.0,
statut: 'Actif'
},
{
id: 2,
code: 'TX-EPG-COMP-M',
nom: 'Taux Épargne Composé Mensuel (Base 365)',
typeTaux: 'Progressif',
periodicite: 'Mensuel',
baseCalcul: 'Base 365',
methodeCalcul: 'Composé',
tauxMaxApplicable: 6.0,
tauxMinApplicable: 0.0,
statut: 'Actif'
},
{
id: 3,
code: 'TX-CRD-VAR-A',
nom: 'Taux Crédit Variable Annuel',
typeTaux: 'Variable',
periodicite: 'Annuel',
baseCalcul: 'Base 360',
methodeCalcul: 'Simple',
tauxMaxApplicable: 50.0,
tauxMinApplicable: 10.0,
statut: 'En Révision'
}
]
}
}
