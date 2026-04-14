import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-produit-tontine',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-produit-tontine.component.html',
styleUrl: './form-produit-tontine.component.scss'
})
export class FormProduitTontineComponent implements OnInit {
activeModal = inject(NgbActiveModal);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() productData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

statutsProduit = [
{ code: 'Actif', libelle: 'Actif' },
{ code: 'Inactif', libelle: 'Inactif' },
{ code: 'En Révision', libelle: 'En Révision' }
];

typesTontine = [
'Rotative',
'Accumulative',
'Modernisée'
];

frequences = [
'Quotidien',
'Hebdomadaire',
'Bi-mensuel',
'Mensuel'
];

// Liste des IDs de frais fictifs (à lier à P.7. TYPES_FRAIS_COMMISSIONS)
fraisGestion = [
{ id: 12, nom: 'Frais de Tenue (Épargne)' },
{ id: 15, nom: 'Frais de Gestion Tontine' }
];

ngOnInit() {
this.initForm();
if (this.productData && this.isEditMode) {
this.editForm();
}
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
id: new FormControl(null),
codeProduit: new FormControl(null),
nomProduit: new FormControl(null),
statut: new FormControl(null),
typeTontine: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
codeProduit: new FormControl(null, [Validators.required, Validators.maxLength(10)]),
nomProduit: new FormControl(null, Validators.required),
statut: new FormControl('En Révision', Validators.required),
typeTontine: new FormControl('Rotative', Validators.required),
frequenceCotisation: new FormControl('Mensuel', Validators.required),
montantCotisation: new FormControl(5000, [Validators.required, Validators.min(100)]),
nombreMaxMembres: new FormControl(10, [Validators.required, Validators.min(2), Validators.max(100)]),
nombreTours: new FormControl(10, [Validators.required, Validators.min(1)]),
reunionObligatoire: new FormControl(false, Validators.required),
gestionTours: new FormControl(true, Validators.required),
fraisGestionID: new FormControl(15, Validators.required)
});
}
}

editForm() {
this.form.patchValue({
id: this.productData?.id,
codeProduit: this.productData?.codeProduit,
nomProduit: this.productData?.nomProduit,
statut: this.productData?.statut,
typeTontine: this.productData?.typeTontine,
frequenceCotisation: this.productData?.frequenceCotisation,
montantCotisation: this.productData?.montantCotisation,
nombreMaxMembres: this.productData?.nombreMaxMembres,
nombreTours: this.productData?.nombreTours,
reunionObligatoire: this.productData?.reunionObligatoire,
gestionTours: this.productData?.gestionTours,
fraisGestionID: this.productData?.fraisGestionID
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
formValue.id = 'TON' + String(Math.floor(Math.random() * 100)).padStart(2, '0');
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
return 'La valeur minimum est invalide';
}
if (field?.hasError('max')) {
return 'La valeur maximale est invalide';
}
return '';
}
}