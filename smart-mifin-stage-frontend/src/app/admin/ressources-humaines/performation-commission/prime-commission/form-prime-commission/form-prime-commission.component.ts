import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-prime-commission-calcul',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-prime-commission.component.html',
styleUrls: ['./form-prime-commission.component.scss']
})
export class FormPrimeCommissionCalculComponent implements OnInit {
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

comptesGL = [
{ id: 641000, nom: 'Salaires de Base' },
{ id: 642000, nom: 'Primes et Commissions' } // Compte GL pour les charges (Classe 6)
];

fichesPaie = [
{ id: 'FP001', periode: 'Juin 2024' },
{ id: 'FP002', periode: 'Juin 2024' }
];

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
const currentMonth = this.datePipe.transform(new Date(), 'yyyy-MM');

if (this.isSearch) {
this.form = new FormGroup({
perId: new FormControl(null),
priPeriode: new FormControl(null),
fipId: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
perId: new FormControl(null, Validators.required),
priPeriode: new FormControl(currentMonth, Validators.required),
priMontantTotal: new FormControl(null, [Validators.required, Validators.min(1)]),
priElementDeclencheur: new FormControl(null, Validators.required),
priDatePaiement: new FormControl(today, Validators.required),
priCompteComptable: new FormControl(642000, Validators.required),
fipId: new FormControl(null)
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
perId: this.modelData?.perId,
priPeriode: this.datePipe.transform(this.modelData?.priPeriode, 'yyyy-MM'),
priMontantTotal: this.modelData?.priMontantTotal,
priElementDeclencheur: this.modelData?.priElementDeclencheur,
priDatePaiement: this.datePipe.transform(this.modelData?.priDatePaiement, 'yyyy-MM-dd'),
priCompteComptable: this.modelData?.priCompteComptable,
fipId: this.modelData?.fipId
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
formValue.id = 'P' + String(Math.floor(Math.random() * 100)).padStart(3, '0');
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
return 'Le montant doit être supérieur à zéro';
}
return '';
}
}