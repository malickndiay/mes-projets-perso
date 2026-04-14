import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-periodicite',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-periodicite.component.html',
styleUrl: './form-periodicite.component.scss'
})
export class FormPeriodiciteComponent implements OnInit {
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

ngOnInit() {
this.initForm();
if (this.modelData && this.isEditMode) {
this.editForm();
}
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
id: new FormControl(null),
nom: new FormControl(null),
code: new FormControl(null),
statut: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
code: new FormControl(null, [Validators.required, Validators.maxLength(5)]),
nom: new FormControl(null, Validators.required),
description: new FormControl(null, Validators.maxLength(255)),
joursReference: new FormControl(30, [Validators.required, Validators.min(0)]),
statut: new FormControl('En Révision', Validators.required)
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
code: this.modelData?.code,
nom: this.modelData?.nom,
description: this.modelData?.description,
joursReference: this.modelData?.joursReference,
statut: this.modelData?.statut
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
return 'La valeur minimum est 0';
}
return '';
}
}