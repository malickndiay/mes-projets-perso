import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-suivi-formation',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-suivi-formation.component.html',
styleUrls: ['./form-suivi-formation.component.scss']
})
export class FormSuiviFormationComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

employes = [
{ id: 'AG001', nom: 'SARR (Agent de Crédit)' },
{ id: 'AG002', nom: 'DIOP (Chef d\'Agence)' },
{ id: 'AG003', nom: 'ZAMBO (Resp. Conformité)' }
];

modelesFormation = [
{ id: 1, nom: 'LBC/FT Fondamentaux', obligatoire: true }, // Basé sur jeu de données [2]
{ id: 2, nom: 'Évaluation de Garantie', obligatoire: false },
{ id: 3, nom: 'Gestion de la Caisse', obligatoire: false }
]; // Basé sur P.29. MODÈLES_FORMATION [6]

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');

if (this.isSearch) {
this.form = new FormGroup({
perId: new FormControl(null),
modForId: new FormControl(null),
sfoCertificationObtenue: new FormControl(null),
sfoLbCftObligatoire: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
perId: new FormControl(null, Validators.required),
modForId: new FormControl(null, Validators.required),
sfoDateDebut: new FormControl(today, Validators.required),
sfoDateFin: new FormControl(null, Validators.required),
sfoCertificationObtenue: new FormControl(false, Validators.required),
sfoScoreEvaluation: new FormControl(null, [Validators.min(0), Validators.max(10)]),
sfoOrganismeFormateur: new FormControl(null, Validators.required),
sfoPieceJustificative: new FormControl(null),
sfoLbCftObligatoire: new FormControl(false)
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
perId: this.modelData?.perId,
modForId: this.modelData?.modForId,
sfoDateDebut: this.datePipe.transform(this.modelData?.sfoDateDebut, 'yyyy-MM-dd'),
sfoDateFin: this.datePipe.transform(this.modelData?.sfoDateFin, 'yyyy-MM-dd'),
sfoCertificationObtenue: this.modelData?.sfoCertificationObtenue,
sfoScoreEvaluation: this.modelData?.sfoScoreEvaluation,
sfoOrganismeFormateur: this.modelData?.sfoOrganismeFormateur,
sfoPieceJustificative: this.modelData?.sfoPieceJustificative,
sfoLbCftObligatoire: this.modelData?.sfoLbCftObligatoire
});
}

save() {
if (this.form.invalid) {
Object.keys(this.form.controls).forEach(key => {
this.form.get(key)?.markAsTouched();
});
return;
}
const formValue = this.form.getRawValue();

if (this.isEditMode) {
this.activeModal.close(formValue);
} else {
formValue.id = 'SF' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
this.activeModal.close(formValue);
}
}

doSearch() {
this.search.emit(this.form.value);
}

close() {
this.activeModal.dismiss('cancel');
}

isFieldInvalid(fieldName: string): boolean {
const field = this.form.get(fieldName);
return !!(field && field.invalid && (field.dirty || field.touched));
}

getErrorMessage(fieldName: string): string {
const field = this.form.get(fieldName);
if (field?.hasError('required')) {
return 'Ce champ est requis';
}
if (field?.hasError('min')) {
return 'Le score doit être positif';
}
if (field?.hasError('max')) {
return 'Le score maximal est 10';
}
return '';
}
}