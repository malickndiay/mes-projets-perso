import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormBICInterrogationComponent } from '../form-bic-interrogation/form-bic-interrogation.component';

@Component({
selector: 'app-list-bic-interrogation',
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
templateUrl: './list-bic-interrogation.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListBICInterrogationComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockInterrogations(), 20);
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

getAvisClass(avis: string): string {
const classes: { [key: string]: string } = {
'Conforme': 'bg-success',
'Incident Positif': 'bg-info',
'Incident Négatif': 'bg-danger',
};
return classes[avis] || 'bg-secondary';
}

getRetourClass(statut: string): string {
return statut === 'Succès' ? 'text-success' : 'text-danger';
}

openViewModal(interrogation: any): void {
const modalRef = this.modalService.open(FormBICInterrogationComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...interrogation };
modalRef.componentInstance.isEditMode = false; // Lecture seule
modalRef.result.then((result) => {
if (result) {
console.log('Interrogation consultée', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormBICInterrogationComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

exportToExcel(): void {
console.log('Export Excel des interrogations BIC en cours...');
}

private getMockInterrogations(): any[] {
return [
{
id: 'BI001',
cliId: 'CLI001',
nomClient: 'DIOP (Amadou)',
dcrId: 'DR001',
referenceCredit: 'Crédit Agricole Saisonnièr (1M)',
binDateInterrogation: new Date('2024-06-25T11:30:00'),
binScoreRecueilli: 720,
binStatutRetour: 'Succès',
binFichierRapport: 'BIC/RPT/DR001/20240625.pdf',
binAvisConformite: 'Conforme'
},
{
id: 'BI002',
cliId: 'CLI004',
nomClient: 'ONANA (Moussa)',
dcrId: 'DR005',
referenceCredit: 'Prêt Personnel Haut Fonctionnaire',
binDateInterrogation: new Date('2024-06-26T15:00:00'),
binScoreRecueilli: 450,
binStatutRetour: 'Succès',
binFichierRapport: 'BIC/RPT/DR005/20240626.pdf',
binAvisConformite: 'Incident Négatif'
},
{
id: 'BI003',
cliId: 'CLI003',
nomClient: 'BITEGHE',
dcrId: 'DR003',
referenceCredit: 'Crédit Éducation (50k)',
binDateInterrogation: new Date('2024-06-25T11:00:00'),
binScoreRecueilli: 680,
binStatutRetour: 'Échec (non trouvé)',
binFichierRapport: 'N/A',
binAvisConformite: 'Conforme'
}
];
}
}