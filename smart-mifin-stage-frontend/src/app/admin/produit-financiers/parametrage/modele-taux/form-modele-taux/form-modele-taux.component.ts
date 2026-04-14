import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-modele-taux',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-modele-taux.component.html',
styleUrl: './form-modele-taux.component.scss'
})
export class FormModeleTauxComponent implements OnInit {
activeModal = inject(NgbActiveModal);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

statuts = [
{ code: 'Actif', libelle: 'Actif' },
{ code: 'Inactif', libelle: 'Inactif' },
{ code: 'En Révision', libelle: 'En Révision' }
];

typesTaux = ['Fixe', 'Variable', 'Progressif'];
periodes = ['Annuel', 'Mensuel'];
basesCalcul = ['Base 360', 'Base 365'];
methodesCalcul = ['Simple', 'Composé'];

ngOnInit() {
this.initForm();
if (this.modelData && this.isEditMode) {
this.editForm();
}
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
code: new FormControl(null),
nom: new FormControl(null),
statut: new FormControl(null),
typeTaux: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
code: new FormControl(null, [Validators.required, Validators.maxLength(10)]),
nom: new FormControl(null, Validators.required),
statut: new FormControl('En Révision', Validators.required),
typeTaux: new FormControl('Fixe', Validators.required),
periodicite: new FormControl('Annuel', Validators.required),
baseCalcul: new FormControl('Base 360', Validators.required),
methodeCalcul: new FormControl('Simple', Validators.required),
tauxMaxApplicable: new FormControl(30.0, [Validators.required, Validators.min(0), Validators.max(100)]),
tauxMinApplicable: new FormControl(0.0, [Validators.required, Validators.min(0)])
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
code: this.modelData?.code,
nom: this.modelData?.nom,
statut: this.modelData?.statut,
typeTaux: this.modelData?.typeTaux,
periodicite: this.modelData?.periodicite,
baseCalcul: this.modelData?.baseCalcul,
methodeCalcul: this.modelData?.methodeCalcul,
tauxMaxApplicable: this.modelData?.tauxMaxApplicable,
tauxMinApplicable: this.modelData?.tauxMinApplicable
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
formValue.id = Math.floor(Math.random() * 100);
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
if (field?.hasError('maxlength')) {
return 'La longueur maximale est dépassée';
}
if (field?.hasError('min')) {
return 'La valeur minimum est 0%';
}
if (field?.hasError('max')) {
return 'La valeur maximale est 100%';
}
return '';
}
}