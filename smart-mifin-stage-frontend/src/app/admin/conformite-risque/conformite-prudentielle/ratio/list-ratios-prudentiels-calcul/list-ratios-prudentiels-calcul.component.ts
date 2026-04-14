import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormRatiosPrudentielsCalculComponent } from '../form-ratios-prudentiels-calcul/form-ratios-prudentiels-calcul.component';

@Component({
selector: 'app-list-ratios-prudentiels-calcul',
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
templateUrl: './list-ratios-prudentiels-calcul.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListRatiosPrudentielsCalculComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockRatios(), 20);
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
'Conforme': 'bg-success',
'Alerte': 'bg-warning',
'Non Conforme (Violation)': 'bg-danger',
};
return classes[statut] || 'bg-secondary';
}

openViewModal(ratio: any): void {
const modalRef = this.modalService.open(FormRatiosPrudentielsCalculComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...ratio };
modalRef.componentInstance.isEditMode = false; // Consultation
modalRef.result.then((result) => {
if (result) {
console.log('Ratio consulté', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormRatiosPrudentielsCalculComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

exportToExcel(): void {
console.log('Export Excel des ratios prudentiels en cours...');
}

private getMockRatios(): any[] {
return [
{
id: 'R001',
ratId: 1,
nomRatio: 'Ratio de Liquidité',
rpcDateCalcul: new Date('2024-06-30'),
rpcValeurCalculee: 0.85,
rpcSeuilMinRegle: 0.80,
rpcSeuilMaxRegle: undefined,
rpcStatutConforme: 'Conforme',
rpcDifférenceSeuil: 0.05,
rpcPisteAudit: 'Ref: GL_20240630_COMPTA'
},
{
id: 'R002',
ratId: 2,
nomRatio: 'Ratio de Solvabilité (Fonds Propres / Total Actif)',
rpcDateCalcul: new Date('2024-06-30'),
rpcValeurCalculee: 0.12,
rpcSeuilMinRegle: 0.10,
rpcSeuilMaxRegle: undefined,
rpcStatutConforme: 'Conforme',
rpcDifférenceSeuil: 0.02,
rpcPisteAudit: 'Ref: GL_20240630_BILAN'
},
{
id: 'R003',
ratId: 3,
nomRatio: 'Plafond Risque (10% Cap Lib)',
rpcDateCalcul: new Date('2024-06-30'),
rpcValeurCalculee: 0.15,
rpcSeuilMinRegle: undefined,
rpcSeuilMaxRegle: 0.10,
rpcStatutConforme: 'Non Conforme (Violation)',
rpcDifférenceSeuil: -0.05,
rpcPisteAudit: 'Ref: DivisionRisque_202406'
}
];
}
}