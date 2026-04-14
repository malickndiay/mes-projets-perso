import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-structure-institutionnelle',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-structure-institutionnelle.component.html',
styleUrls: ['./form-structure-institutionnelle.component.scss']
})
export class FormStructureInstitutionnelleComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() modelData: any;
@Input() isEditMode: boolean = true; // Par défaut, on est en mode édition pour cette entité unique
@Output() submit: EventEmitter<any> = new EventEmitter();

autorites = ['BCEAO', 'BEAC', 'Banque Centrale Nationale (Autre)'];
devises = ['XOF', 'XAF', 'USD', 'EUR'];
categories = [5-7]; // Exemple de classification nationale [3]

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');

this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
instNom: new FormControl(null, Validators.required),
instCodePrudentiel: new FormControl(null, [Validators.required, Validators.maxLength(10)]),
instCatégorieEmf: new FormControl(2, Validators.required),
instDateAgrément: new FormControl(today, Validators.required),
instCapitalSocial: new FormControl(null, [Validators.required, Validators.min(1000000)]),
instAutoritéMonétaire: new FormControl('BCEAO', Validators.required),
instDevisePrincipale: new FormControl('XOF', Validators.required)
});
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
instNom: this.modelData?.instNom,
instCodePrudentiel: this.modelData?.instCodePrudentiel,
instCatégorieEmf: this.modelData?.instCatégorieEmf,
instDateAgrément: this.datePipe.transform(this.modelData?.instDateAgrément, 'yyyy-MM-dd'),
instCapitalSocial: this.modelData?.instCapitalSocial,
instAutoritéMonétaire: this.modelData?.instAutoritéMonétaire,
instDevisePrincipale: this.modelData?.instDevisePrincipale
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

// INST_ID est 1 car il s'agit de l'entité unique de l'IMF
if (!this.modelData?.id) {
formValue.id = 1; 
}
this.activeModal.close(formValue);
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
if (field?.hasError('maxlength')) {
return 'Code trop long';
}
if (field?.hasError('min')) {
return 'Le capital doit être supérieur à 1 000 000';
}
return '';
}
}