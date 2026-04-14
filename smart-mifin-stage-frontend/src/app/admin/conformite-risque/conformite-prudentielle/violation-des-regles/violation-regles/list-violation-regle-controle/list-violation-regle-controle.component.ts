import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormViolationRegleControleComponent } from '../form-violation-regle-controle/form-violation-regle-controle.component';

@Component({
selector: 'app-list-violation-regle-controle',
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
templateUrl: './list-violation-regle-controle.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListViolationRegleControleComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockViolations(), 20);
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

getGraviteBadgeClass(gravite: string): string {
const classes: { [key: string]: string } = {
'Majeure': 'bg-danger',
'Modérée': 'bg-warning',
'Mineure': 'bg-info',
};
return classes[gravite] || 'bg-secondary';
}

getStatutBadgeClass(statut: string): string {
const classes: { [key: string]: string } = {
'Ouverte': 'bg-danger',
'En Cours de Remédiation': 'bg-warning',
'Clôturée': 'bg-success',
};
return classes[statut] || 'bg-secondary';
}

openEditModal(violation: any): void {
const modalRef = this.modalService.open(FormViolationRegleControleComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...violation };
modalRef.componentInstance.isEditMode = true; // Mode Remédiation
modalRef.result.then((result) => {
if (result) {
console.log('Violation mise à jour/remédiation enregistrée', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormViolationRegleControleComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

exportToExcel(): void {
console.log('Export Excel des violations de contrôle interne en cours...');
}

private getMockViolations(): any[] {
return [
{
id: 'V001',
conIntId: 10,
nomRegle: 'Double Validation Décaissement > 1M',
vrcDateDetection: new Date('2024-06-25T10:30:00'),
vrcDescription: 'Décaissement du prêt L010 (1.5M FCFA) effectué par l\'Agent SARR sans l\'approbation finale du Chef d\'Agence (niveau 2 requis).',
vrcGravite: 'Majeure',
vrcModuleSource: 'Crédit',
vrcAgentResponsableId: 201,
nomAgentResponsable: 'SARR (Agent de Crédit)',
vrcActionCorrectriceId: undefined,
vrcStatut: 'Ouverte'
},
{
id: 'V002',
conIntId: 25,
nomRegle: 'Rafraîchissement KYC Expiré',
vrcDateDetection: new Date('2024-06-26T09:00:00'),
vrcDescription: 'Dossier CLI004 (ONANA) classé à Risque Élevé et Statut KYC Expiré. Le compte est resté actif pendant 6 mois.',
vrcGravite: 'Modérée',
vrcModuleSource: 'KYC',
vrcAgentResponsableId: 305,
nomAgentResponsable: 'Diouf (Chef d\'Agence)',
vrcActionCorrectriceId: 'ACT001',
vrcStatut: 'En Cours de Remédiation'
},
{
id: 'V003',
conIntId: 5,
nomRegle: 'Plafond Caisse Dépassé',
vrcDateDetection: new Date('2024-06-26T14:00:00'),
vrcDescription: 'Le solde du Guichet 1 a atteint 5.2M FCFA, dépassant la limite maximale de 5M FCFA.',
vrcGravite: 'Mineure',
vrcModuleSource: 'Caisse',
vrcAgentResponsableId: 501,
nomAgentResponsable: 'SOW (Caissier)',
vrcActionCorrectriceId: 'ACT002',
vrcStatut: 'Clôturée'
}
];
}
}