import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-fiche-paie',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-fiche-paie.component.html',
styleUrls: ['./form-fiche-paie.component.scss']
})
export class FormFichePaieComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false; // Mode consultation/validation
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

employes = [
{ id: 'AG001', nom: 'SARR' },
{ id: 'AG002', nom: 'DIOP' },
{ id: 'AG003', nom: 'ZAMBO' }
];

statuts = ['Calculé', 'Validé', 'Payé', 'Annulé'];

// Mock pour simuler la ventilation détaillée (7.04. DETAIL_FICHE_PAIE)
detailPaieMock = [
{ nom: 'Salaire de Base', type: 'Gain', montant: 150000, base: 'Montant Fixe' },
{ nom: 'Prime de Performance', type: 'Gain', montant: 35000, base: 'Formule (7.07)' },
{ nom: 'Retenue Charges Sociales', type: 'Retenue', montant: 25000, base: '9.7% Brut' },
{ nom: 'Impôt sur le Revenu', type: 'Retenue', montant: 10000, base: 'Barème Légal' },
{ nom: 'Remboursement Avance (7.05)', type: 'Retenue', montant: 10000, base: 'Mensualité Fixe' }
];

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
fipPeriode: new FormControl(null),
fipStatut: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
perId: new FormControl({ value: null, disabled: true }),
fipPeriode: new FormControl({ value: null, disabled: true }),
fipSalaireBrut: new FormControl({ value: null, disabled: true }),
fipTotalRetenues: new FormControl({ value: null, disabled: true }),
fipSalaireNetAPayer: new FormControl({ value: null, disabled: true }),
fipTotalChargesPatronales: new FormControl({ value: null, disabled: true }),
fipDatePaiement: new FormControl(today, Validators.required), // Peut être édité manuellement
fipStatut: new FormControl('Calculé', Validators.required), // Éditable pour la validation
fipFichierPaie: new FormControl({ value: null, disabled: true })
});
}

// Désactiver tous les champs financiers car ils proviennent du calcul 7.04
if (this.isEditMode) {
this.form.get('fipDatePaiement')?.enable();
this.form.get('fipStatut')?.enable();
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
perId: this.modelData?.perId,
fipPeriode: this.datePipe.transform(this.modelData?.fipPeriode, 'yyyy-MM'),
fipSalaireBrut: this.modelData?.fipSalaireBrut,
fipTotalRetenues: this.modelData?.fipTotalRetenues,
fipSalaireNetAPayer: this.modelData?.fipSalaireNetAPayer,
fipTotalChargesPatronales: this.modelData?.fipTotalChargesPatronales,
fipDatePaiement: this.datePipe.transform(this.modelData?.fipDatePaiement, 'yyyy-MM-dd'),
fipStatut: this.modelData?.fipStatut,
fipFichierPaie: this.modelData?.fipFichierPaie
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

this.activeModal.close(formValue);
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
return '';
}

getEmployeNom(perId: string): string {
const employe = this.employes.find(e => e.id === perId);
return employe ? employe.nom : 'Inconnu';
}
}