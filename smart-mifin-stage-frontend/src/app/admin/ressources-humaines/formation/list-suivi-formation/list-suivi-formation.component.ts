import { Component, ViewChildren, type QueryList, type OnInit, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { TableFooterComponent } from '@/app/components/table/table-footer/table-footer.component';
import { TableHeaderComponent } from '@/app/components/table/table-header/table-header.component';
import { NgbdSortableHeader, type SortEvent } from '@/app/core/directive/sortable.directive';
import { TableService } from '@/app/core/service/table.service';
import { FormSuiviFormationComponent } from '../form-suivi-formation/form-suivi-formation.component';

@Component({
selector: 'app-list-suivi-formation',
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
templateUrl: './list-suivi-formation.component.html',
styles: ``,
providers: [TableService, DecimalPipe]
})
export class ListSuiviFormationComponent implements OnInit {
private readonly modalService = inject(NgbModal);
produits$: Observable<any[]>;
total$: Observable<number>;
@ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader<any>>;

constructor(public tableService: TableService<any>) {
this.produits$ = this.tableService.items$;
this.total$ = this.tableService.total$;
}

ngOnInit(): void {
this.tableService.setItems(this.getMockFormations(), 20);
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

getCertifBadgeClass(certifie: boolean): string {
return certifie ? 'bg-success' : 'bg-danger';
}

getLBCFTBadgeClass(obligatoire: boolean): string {
return obligatoire ? 'bg-warning' : 'bg-info';
}

openAddModal(size?: any): void {
const modalRef = this.modalService.open(FormSuiviFormationComponent, { size: size ?? 'xl', backdrop: 'static' });
modalRef.result.then((result) => {
if (result) {
console.log('Nouvel enregistrement de formation ajouté', result);
}
});
}

openEditModal(formation: any): void {
const modalRef = this.modalService.open(FormSuiviFormationComponent, { size: 'xl', backdrop: 'static' });
modalRef.componentInstance.modelData = { ...formation };
modalRef.componentInstance.isEditMode = true;
modalRef.result.then((result) => {
if (result) {
console.log('Enregistrement de formation mis à jour', result);
}
});
}

openSearchModal(): void {
const modalRef = this.modalService.open(FormSuiviFormationComponent, { size: 'lg', backdrop: 'static' });
modalRef.componentInstance.isSearch = true;
modalRef.result.then((result) => {
if (result) {
console.log('Recherche effectuée', result);
}
});
}

viewModel(formation: any): void {
console.log('Voir détails de la formation:', formation);
}

exportToExcel(): void {
console.log('Export Excel en cours...');
}

private getMockFormations(): any[] {
return [
{
id: 'SF001',
perId: 'AG001',
nomEmploye: 'SARR',
modForId: 1,
nomFormation: 'LBC/FT Fondamentaux',
sfoDateDebut: new Date('2024-01-08'),
sfoDateFin: new Date('2024-01-10'),
sfoCertificationObtenue: true,
sfoScoreEvaluation: 8.5,
sfoOrganismeFormateur: 'Interne Conformité',
sfoPieceJustificative: 'Certif_SF001_2024.PDF',
sfoLbCftObligatoire: true
},
{
id: 'SF002',
perId: 'AG002',
nomEmploye: 'DIOP',
modForId: 2,
nomFormation: 'Évaluation de Garantie',
sfoDateDebut: new Date('2024-05-13'),
sfoDateFin: new Date('2024-05-15'),
sfoCertificationObtenue: true,
sfoScoreEvaluation: 7.2,
sfoOrganismeFormateur: 'Cabinet Expert X',
sfoPieceJustificative: 'Attestation_SF002_2024.PDF',
sfoLbCftObligatoire: false
},
{
id: 'SF003',
perId: 'AG003',
nomEmploye: 'ZAMBO',
modForId: 1,
nomFormation: 'LBC/FT Fondamentaux',
sfoDateDebut: new Date('2023-08-28'),
sfoDateFin: new Date('2023-09-01'),
sfoCertificationObtenue: true,
sfoScoreEvaluation: 9.5,
sfoOrganismeFormateur: 'Interne Conformité',
sfoPieceJustificative: 'Certif_SF003_2023.PDF',
sfoLbCftObligatoire: true
}
]
}
}