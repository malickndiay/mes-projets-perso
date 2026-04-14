import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormBICAlimentationFluxComponent } from '../form-bic-alimentation-flux/form-bic-alimentation-flux.component';

@Component({
selector: 'app-list-bic-alimentation-flux',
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
templateUrl: './list-bic-alimentation-flux.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListBICAlimentationFluxComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockFlux(), 20);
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
'Validé Intégralement': 'bg-success',
'Envoyé': 'bg-info',
'Reçu': 'bg-primary',
'Rejets en Attente de Correction': 'bg-danger',
};
return classes[statut] || 'bg-secondary';
}

openEditModal(flux: any): void {
const modalRef = this.modalService.open(FormBICAlimentationFluxComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...flux };
modalRef.componentInstance.isEditMode = true; // Mode Correction/Suivi
modalRef.result.then((result) => {
if (result) {
console.log('Statut du flux BIC mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormBICAlimentationFluxComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

exportToExcel(): void {
console.log('Export Excel des flux d\'alimentation BIC en cours...');
}

private getMockFlux(): any[] {
return [
{
id: 'BA01',
bafPeriode: new Date('2024-05-31'),
bafDateEnvoi: new Date('2024-06-05T10:00:00'),
bafNbEnregistrements: 1500,
bafNbRejets: 5,
bafStatut: 'Rejets en Attente de Correction',
bafFichierLog: 'LOG_BIC_202405_001.pdf',
bafAgentResponsable: 3,
nomAgentResponsable: 'ZAMBO (Responsable Conformité)'
},
{
id: 'BA02',
bafPeriode: new Date('2024-04-30'),
bafDateEnvoi: new Date('2024-05-05T11:00:00'),
bafNbEnregistrements: 1450,
bafNbRejets: 0,
bafStatut: 'Validé Intégralement',
bafFichierLog: 'LOG_BIC_202404_001.pdf',
bafAgentResponsable: 3,
nomAgentResponsable: 'ZAMBO (Responsable Conformité)'
},
{
id: 'BA03',
bafPeriode: new Date('2024-06-30'),
bafDateEnvoi: new Date('2024-07-05T09:00:00'),
bafNbEnregistrements: 1550,
bafNbRejets: 0,
bafStatut: 'Envoyé',
bafFichierLog: 'LOG_BIC_202406_001.pdf',
bafAgentResponsable: 3,
nomAgentResponsable: 'ZAMBO (Responsable Conformité)'
}
];
}
}