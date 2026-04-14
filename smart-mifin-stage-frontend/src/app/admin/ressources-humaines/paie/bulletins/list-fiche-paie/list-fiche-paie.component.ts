import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormFichePaieComponent } from '../form-fiche-paie/form-fiche-paie.component';

@Component({
selector: 'app-list-fiche-paie',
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
templateUrl: './list-fiche-paie.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListFichePaieComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockFichesPaie(), 20);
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
'Payé': 'bg-success',
'Validé': 'bg-primary',
'Calculé': 'bg-info',
'Annulé': 'bg-danger',
};
return classes[statut] || 'bg-secondary';
}

openAddModal(size?: any): void {
// La fiche de paie est généralement générée par le système, non créée manuellement
console.log("Lancement du processus de calcul de paie (non implémenté ici)");
}

openEditModal(fiche: any): void {
const modalRef = this.modalService.open(FormFichePaieComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...fiche };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Fiche de paie mise à jour/validée', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormFichePaieComponent, { size: 'lg', backdrop: 'static' });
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

private getMockFichesPaie(): any[] {
return [
{
id: 'FP001',
perId: 'AG001',
nomEmploye: 'SARR',
fipPeriode: new Date('2024-06-01'),
fipSalaireBrut: 185000,
fipTotalRetenues: 45000,
fipSalaireNetAPayer: 140000,
fipTotalChargesPatronales: 60000,
fipDatePaiement: new Date('2024-07-05'),
fipStatut: 'Payé',
fipFichierPaie: 'FP001_SARR_0624.PDF'
},
{
id: 'FP002',
perId: 'AG002',
nomEmploye: 'DIOP',
fipPeriode: new Date('2024-06-01'),
fipSalaireBrut: 650000,
fipTotalRetenues: 155000,
fipSalaireNetAPayer: 495000,
fipTotalChargesPatronales: 250000,
fipDatePaiement: new Date('2024-07-05'),
fipStatut: 'Payé',
fipFichierPaie: 'FP002_DIOP_0624.PDF'
},
{
id: 'FP003',
perId: 'AG003',
nomEmploye: 'ZAMBO',
fipPeriode: new Date('2024-06-01'),
fipSalaireBrut: 850000,
fipTotalRetenues: 200000,
fipSalaireNetAPayer: 650000,
fipTotalChargesPatronales: 300000,
fipDatePaiement: new Date('2024-07-05'),
fipStatut: 'Validé',
fipFichierPaie: 'FP003_ZAMBO_0624.PDF'
}
];
}
}