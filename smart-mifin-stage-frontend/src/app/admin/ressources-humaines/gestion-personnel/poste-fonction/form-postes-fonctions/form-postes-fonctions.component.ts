import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-postes-fonctions',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-postes-fonctions.component.html',
styleUrls: ['./form-postes-fonctions.component.scss']
})
export class FormPostesFonctionsComponent implements OnInit {
activeModal = inject(NgbActiveModal);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

niveaux = Array.from({ length: 9 }, (_, i) => i + 1); // Niveaux 1 à 9

ngOnInit() {
this.initForm();
if (this.modelData && (this.isEditMode || this.isSearch)) {
this.editForm();
}
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
nom: new FormControl(null),
code: new FormControl(null),
niveauHierarchique: new FormControl(null),
agenceRattachement: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
code: new FormControl(null, [Validators.required, Validators.maxLength(10)]),
nom: new FormControl(null, Validators.required),
niveauHierarchique: new FormControl(5, [Validators.required, Validators.min(1), Validators.max(9)]),
agenceRattachement: new FormControl(true, Validators.required),
delegationCreditMax: new FormControl(0, [Validators.required, Validators.min(0)]),
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
code: this.modelData?.code,
nom: this.modelData?.nom,
niveauHierarchique: this.modelData?.niveauHierarchique,
agenceRattachement: this.modelData?.agenceRattachement,
delegationCreditMax: this.modelData?.delegationCreditMax > 999999990 ? 999999999 : this.modelData?.delegationCreditMax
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
formValue.id = Math.floor(Math.random() * 10) + 5; // Simuler un nouvel ID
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
return 'Le code est trop long (max 10 caractères)';
}
if (field?.hasError('min') || field?.hasError('max')) {
return 'Le niveau hiérarchique doit être entre 1 et 9';
}
return '';
}
}