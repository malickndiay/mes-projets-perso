import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormBICConsentementComponent } from '../form-bic-consentement/form-bic-consentement.component';
import { RouterLink } from '@angular/router';

@Component({
selector: 'app-list-bic-consentement',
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
templateUrl: './list-bic-consentement.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListBICConsentementComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockConsentements(), 20);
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

getStatutClass(statut: boolean): string {
return statut ? 'bg-success' : 'bg-danger';
}

getStatutLabel(statut: boolean): string {
return statut ? 'Accordé' : 'Refusé / Révoqué';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormBICConsentementComponent, { size: size ?? 'lg', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouveau consentement BIC enregistré', result);
}
});
}

openEditModal(consentement: any): void {
const modalRef = this.modalService.open(FormBICConsentementComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...consentement };
modalRef.componentInstance.isEditMode = true; // Permettre la révocation
modalRef.result.then((result) => {
if (result) {
console.log('Consentement BIC mis à jour (Révocation/Modification)', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormBICConsentementComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

exportToExcel(): void {
console.log('Export Excel des consentements BIC en cours...');
}

private getMockConsentements(): any[] {
return [
{
id: 'B001',
cliId: 'CLI001',
nomClient: 'DIOP (Amadou)',
bccType: 'Alimentation & Consultation',
bccStatut: true, 
bccDateObtention: new Date('2024-05-01T11:00:00'),
bccDateExpiration: new Date('2027-05-01'),
bccJournalPisteAudit: 'Ref: CPT-CONS-501-A'
},
{
id: 'B002',
cliId: 'CLI004',
nomClient: 'ONANA (Haut Fonctionnaire)',
bccType: 'Consultation',
bccStatut: false, 
bccDateObtention: new Date('2023-11-10T15:00:00'),
bccDateExpiration: undefined,
bccJournalPisteAudit: 'Ref: SYS-REFUS-450-N'
},
{
id: 'B003',
cliId: 'CLI010',
nomClient: 'GUEYE (Ousmane)',
bccType: 'Alimentation',
bccStatut: true, 
bccDateObtention: new Date('2024-03-20T09:00:00'),
bccDateExpiration: new Date('2025-03-20'),
bccJournalPisteAudit: 'Ref: APP-MOB-2024-03'
}
];
}
}