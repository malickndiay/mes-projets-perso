import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-composantes-paie',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-composantes-paie.component.html',
styleUrls: ['./form-composantes-paie.component.scss']
})
export class FormComposantesPaieComponent implements OnInit {
activeModal = inject(NgbActiveModal);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

typesComposante = ['Gain', 'Retenue', 'Charge Patronale'];
basesCalcul = ['Montant fixe', 'Pourcentage du Salaire de Base', 'Formule'];
periodes = ['Mensuel', 'Annuel', 'Unique'];

comptesGL = [
// Basé sur P.20 et les exemples 7.07 et 7.04
{ id: 641000, nom: '641000 - Salaires de Base (Charge)' },
{ id: 642000, nom: '642000 - Primes et Commissions (Charge)' },
{ id: 431000, nom: '431000 - Dettes Sociales (Passif)' },
{ id: 445000, nom: '445000 - Impôts et Taxes sur Personnel (Passif)' }
];

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
nom: new FormControl(null),
type: new FormControl(null),
baseCalcul: new FormControl(null),
periodicite: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
nom: new FormControl(null, Validators.required),
type: new FormControl('Gain', Validators.required),
baseCalcul: new FormControl('Montant fixe', Validators.required),
compteComptableId: new FormControl(null, Validators.required),
periodicite: new FormControl('Mensuel', Validators.required)
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
nom: this.modelData?.nom,
type: this.modelData?.type,
baseCalcul: this.modelData?.baseCalcul,
compteComptableId: this.modelData?.compteComptableId,
periodicite: this.modelData?.periodicite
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
formValue.id = Math.floor(Math.random() * 100) + 50; // Nouvel ID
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
return '';
}
}