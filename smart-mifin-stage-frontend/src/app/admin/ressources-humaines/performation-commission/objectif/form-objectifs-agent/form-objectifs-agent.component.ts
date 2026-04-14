import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-objectifs-agent',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-objectifs-agent.component.html',
styleUrls: ['./form-objectifs-agent.component.scss']
})
export class FormObjectifsAgentComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false; // Mode consultation/validation
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

employes = [
{ id: 'AG001', nom: 'SARR (Agent de Crédit)' },
{ id: 'AG002', nom: 'DIOP (Chef d\'Agence)' },
{ id: 'AG003', nom: 'ZAMBO (Resp. Conformité)' }
];

typesObjectif: any['objType'][] = [
'Encours de Crédit',
'Collecte d\'Épargne',
'Taux de Recouvrement (PAR)',
'Nombre de Nouveaux Clients'
];

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
const currentMonth = this.datePipe.transform(new Date(), 'yyyy-MM');
const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');

if (this.isSearch) {
this.form = new FormGroup({
perId: new FormControl(null),
objPeriode: new FormControl(null),
objType: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
perId: new FormControl(null, Validators.required),
objPeriode: new FormControl(currentMonth, Validators.required),
objType: new FormControl(null, Validators.required),
objValeurCible: new FormControl(null, [Validators.required, Validators.min(0)]),

// Champs de suivi (Calculé ou mis à jour)
objValeurRealisee: new FormControl(0, Validators.required),
objPourcentageAtteinte: new FormControl({ value: 0, disabled: true }),
objPrimeAssociee: new FormControl(0),
objDateValidation: new FormControl(null)
});

// Écoute des valeurs pour recalculer le pourcentage
this.form.get('objValeurCible')?.valueChanges.subscribe(() => this.calculateAttainment());
this.form.get('objValeurRealisee')?.valueChanges.subscribe(() => this.calculateAttainment());
}
}

calculateAttainment() {
const cible = this.form.get('objValeurCible')?.value || 0;
const realisee = this.form.get('objValeurRealisee')?.value || 0;
let attainment = 0;

if (cible > 0) {
attainment = realisee / cible;
}
this.form.get('objPourcentageAtteinte')?.setValue(attainment, { emitEvent: false });

// Simuler le calcul de prime (si atteinte > 100%, prime de 50000 FCFA pour l'exemple)
if (attainment >= 1.0) {
const primeBase = 50000;
this.form.get('objPrimeAssociee')?.setValue(Math.floor(attainment) * primeBase);
} else {
this.form.get('objPrimeAssociee')?.setValue(0);
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
perId: this.modelData?.perId,
objPeriode: this.datePipe.transform(this.modelData?.objPeriode, 'yyyy-MM'),
objType: this.modelData?.objType,
objValeurCible: this.modelData?.objValeurCible,
objValeurRealisee: this.modelData?.objValeurRealisee,
objPourcentageAtteinte: this.modelData?.objPourcentageAtteinte,
objPrimeAssociee: this.modelData?.objPrimeAssociee,
objDateValidation: this.modelData?.objDateValidation ? this.datePipe.transform(this.modelData.objDateValidation, 'yyyy-MM-dd') : null
});

// En mode consultation/édition, les champs d'octroi sont protégés
if (this.isEditMode) {
this.form.get('perId')?.disable();
this.form.get('objPeriode')?.disable();
this.form.get('objType')?.disable();
this.form.get('objValeurCible')?.disable();

// Seuls la réalisation et la validation sont éditable
this.form.get('objValeurRealisee')?.enable();
this.form.get('objDateValidation')?.enable();
this.form.get('objPrimeAssociee')?.enable(); // Pour ajustement manuel de la prime si nécessaire
}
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
// Mise à jour de la réalisation et validation
this.activeModal.close(formValue);
} else {
// Création
formValue.id = 'O' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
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
return 'La valeur doit être positive';
}
return '';
}

getUnit(type: string): string {
if (type.includes('Crédit') || type.includes('Épargne')) return 'FCFA';
if (type.includes('PAR')) return 'Ratio (ex: 0.95)';
if (type.includes('Clients')) return 'Unités';
return '';
}
}