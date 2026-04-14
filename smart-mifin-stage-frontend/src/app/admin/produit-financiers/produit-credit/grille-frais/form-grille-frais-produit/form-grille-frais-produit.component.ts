import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

// Interfaces simplifiées pour les sélecteurs (mocks)
interface TypeFraisMock {
id: number;
nom: string;
baseCalcul: 'Montant fixe' | 'Pourcentage du capital' | 'Pourcentage du montant en retard' | 'Pourcentage du montant emprunté';
}

interface ProduitMock {
id: string;
code: string;
nom: string;
}

@Component({
selector: 'app-form-grille-frais-produit',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-grille-frais-produit.component.html',
styleUrl: './form-grille-frais-produit.component.scss'
})
export class FormGrilleFraisProduitComponent implements OnInit {
activeModal = inject(NgbActiveModal);
form!: FormGroup;
datePipe = inject(DatePipe);
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

produits: ProduitMock[] = [
{ id: 'P001', code: 'CRD-AGRI', nom: 'Crédit Agricole' },
{ id: 'P002', code: 'EPG-LIBRE', nom: 'Compte Épargne Basique' },
{ id: 'P004', code: 'DAT-6M', nom: 'DAT 6 Mois' }
];

typesFrais: TypeFraisMock[] = [
{ id: 10, nom: 'Frais de Dossier (Origination)', baseCalcul: 'Pourcentage du capital' },
{ id: 11, nom: 'Pénalité de Retard J+7', baseCalcul: 'Pourcentage du montant en retard' },
{ id: 12, nom: 'Frais de Tenue de Compte', baseCalcul: 'Montant fixe' },
{ id: 13, nom: 'Frais de Retrait Anticipé', baseCalcul: 'Pourcentage du capital' }
];

selectedFraisBaseCalcul: string | null = null;

ngOnInit() {
this.initForm();
if (this.modelData && this.isEditMode) {
this.editForm();
}

if (!this.isSearch) {
this.form.get('tfcId')?.valueChanges.subscribe(tfcId => {
this.updateFraisType(tfcId);
});
this.updateFraisType(this.form.get('tfcId')?.value);
}
}

private updateFraisType(tfcId: number) {
const selectedFrais = this.typesFrais.find(f => f.id === tfcId);
this.selectedFraisBaseCalcul = selectedFrais ? selectedFrais.baseCalcul : null;
this.applyValidationRules();
}

private applyValidationRules() {
const montantFixeControl = this.form.get('montantFixe');
const pourcentageControl = this.form.get('pourcentage');

montantFixeControl?.clearValidators();
pourcentageControl?.clearValidators();

if (this.selectedFraisBaseCalcul === 'Montant fixe') {
montantFixeControl?.setValidators([Validators.required, Validators.min(0)]);
} else if (this.selectedFraisBaseCalcul?.startsWith('Pourcentage')) {
pourcentageControl?.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
}

montantFixeControl?.updateValueAndValidity();
pourcentageControl?.updateValueAndValidity();
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
prdId: new FormControl(null),
tfcId: new FormControl(null),
dateEntreeEnVigueur: new FormControl(null),
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
prdId: new FormControl(null, Validators.required),
tfcId: new FormControl(null, Validators.required),
montantFixe: new FormControl(null),
pourcentage: new FormControl(null),
minimumApplique: new FormControl(0, Validators.min(0)),
maximumApplique: new FormControl(null, Validators.min(0)),
dateEntreeEnVigueur: new FormControl(this.datePipe.transform(new Date(), 'yyyy-MM-dd'), Validators.required)
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
prdId: this.modelData?.prdId,
tfcId: this.modelData?.tfcId,
montantFixe: this.modelData?.montantFixe,
pourcentage: this.modelData?.pourcentage,
minimumApplique: this.modelData?.minimumApplique || 0,
maximumApplique: this.modelData?.maximumApplique,
dateEntreeEnVigueur: this.datePipe.transform(this.modelData?.dateEntreeEnVigueur, 'yyyy-MM-dd')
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

if (formValue.montantFixe === null) delete formValue.montantFixe;
if (formValue.pourcentage === null) delete formValue.pourcentage;
if (formValue.minimumApplique === null) delete formValue.minimumApplique;
if (formValue.maximumApplique === null) delete formValue.maximumApplique;

if (this.isEditMode) {
this.activeModal.close(formValue);
} else {
formValue.id = 'GFP' + String(Math.floor(Math.random() * 100)).padStart(2, '0');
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
if (field?.hasError('max')) {
return 'La valeur maximale est 100%';
}
return '';
}
}
