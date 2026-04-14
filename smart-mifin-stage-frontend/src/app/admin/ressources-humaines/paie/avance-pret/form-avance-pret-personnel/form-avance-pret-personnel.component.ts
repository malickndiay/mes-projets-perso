import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-avance-pret-personnel',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-avance-pret-personnel.component.html',
styleUrls: ['./form-avance-pret-personnel.component.scss']
})
export class FormAvancePretPersonnelComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData:  any;
@Input() isEditMode: boolean = false; // Mode consultation/Mise à jour (car les avances sont des créances vivantes)
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

employes = [
{ id: 'AG001', nom: 'SARR (Agent de Crédit)' }, 
{ id: 'AG002', nom: 'DIOP (Chef d\'Agence)' }, 
{ id: 'AG003', nom: 'ZAMBO (Resp. Conformité)' } 
];

typesAvance = ['Avance sur Salaire', 'Prêt Social', 'Prêt Avantage'];
statuts = ['Actif', 'Soldé', 'Radié'];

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
appType: new FormControl(null),
appStatut: new FormControl(null),
appDateOctroiMin: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
perId: new FormControl(null, Validators.required),
appDateOctroi: new FormControl(today, Validators.required),
appMontantInitial: new FormControl(null, [Validators.required, Validators.min(100)]),
appSoldeRestant: new FormControl(null, [Validators.required, Validators.min(0)]), // Doit être <= Initial
appType: new FormControl('Avance sur Salaire', Validators.required),
appNbreEcheances: new FormControl(1, [Validators.required, Validators.min(1)]),
appMontantMensuel: new FormControl(null, [Validators.required, Validators.min(1)]), // Calculé
appCompteComptable: new FormControl('462000', Validators.required), // Compte GL Créance Personnel
appStatut: new FormControl('Actif', Validators.required)
});

// Calcul du montant mensuel (simplifié : Initial / Nombre d'échéances)
this.form.get('appMontantInitial')?.valueChanges.subscribe(() => this.calculateMensualite());
this.form.get('appNbreEcheances')?.valueChanges.subscribe(() => this.calculateMensualite());

// En mode création, initialiser le solde restant égal au montant initial
if (!this.isEditMode) {
this.form.get('appMontantInitial')?.valueChanges.subscribe(initial => {
this.form.get('appSoldeRestant')?.setValue(initial, { emitEvent: false });
});
}

// En mode consultation/édition, verrouiller la plupart des champs d'octroi
if (this.isEditMode) {
this.form.get('perId')?.disable();
this.form.get('appDateOctroi')?.disable();
this.form.get('appMontantInitial')?.disable();
this.form.get('appNbreEcheances')?.disable();
this.form.get('appCompteComptable')?.disable();
// On laisse 'appSoldeRestant', 'appType', et 'appStatut' modifiables pour simuler la mise à jour par remboursement ou radiation manuelle.
}
}
}

calculateMensualite() {
const initial = this.form.get('appMontantInitial')?.value;
const nbre = this.form.get('appNbreEcheances')?.value;

if (initial > 0 && nbre > 0) {
const mensualite = Math.ceil(initial / nbre);
this.form.get('appMontantMensuel')?.setValue(mensualite, { emitEvent: false });
} else {
this.form.get('appMontantMensuel')?.setValue(0, { emitEvent: false });
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
perId: this.modelData?.perId,
appDateOctroi: this.datePipe.transform(this.modelData?.appDateOctroi, 'yyyy-MM-dd'),
appMontantInitial: this.modelData?.appMontantInitial,
appSoldeRestant: this.modelData?.appSoldeRestant,
appType: this.modelData?.appType,
appNbreEcheances: this.modelData?.appNbreEcheances,
appMontantMensuel: this.modelData?.appMontantMensuel,
appCompteComptable: this.modelData?.appCompteComptable,
appStatut: this.modelData?.appStatut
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
// Mise à jour du solde restant et/ou statut
this.activeModal.close(formValue);
} else {
// Création
formValue.id = 'AP' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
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
return 'Le montant doit être positif';
}
return '';
}
}