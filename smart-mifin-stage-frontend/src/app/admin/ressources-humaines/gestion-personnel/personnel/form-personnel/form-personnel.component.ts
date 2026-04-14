import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-personnel',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-personnel.component.html',
styleUrls: ['./form-personnel.component.scss']
})
export class FormPersonnelComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

postes = [
{ id: 1, nom: 'Agent de Crédit Junior', code: 'AC-01' },
{ id: 2, nom: 'Chef d\'Agence', code: 'CA-01' },
{ id: 4, nom: 'Responsable Conformité', code: 'CON-01' }
];

typesContrat = [
{ id: 1, nom: 'CDI (Contrat Durée Indéterminée)' },
{ id: 2, nom: 'CDD (Contrat Durée Déterminée)' }
]; // Mock basé sur P.26

agences = [
{ id: 1, nom: 'Siège Central Dakar' },
{ id: 3, nom: 'Agence Rurale Nord' }
]; // Basé sur les mock du module 12

statuts = ['Actif', 'Congé', 'Démissionnaire', 'Licencié'];

rolesSysteme = ['Agent de Crédit', 'Manager Agence', 'Administrateur Conformité', 'Caissier'];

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
nom: new FormControl(null),
posId: new FormControl(null),
statut: new FormControl(null),
pepStatut: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
nom: new FormControl(null, Validators.required),
prenom: new FormControl(null, Validators.required),
dateNaissance: new FormControl(null, Validators.required),
numeroCni: new FormControl(null, Validators.required),
emailPro: new FormControl(null, [Validators.required, Validators.email]),

// Contrat & Administratif
posId: new FormControl(null, Validators.required),
typCtrId: new FormControl(1, Validators.required),
dateEmbauche: new FormControl(today, Validators.required),
dateFinContrat: new FormControl(null),
salaireBase: new FormControl(null, [Validators.required, Validators.min(10000)]),
agenceRattachementId: new FormControl(null, Validators.required),
statut: new FormControl('Actif', Validators.required),

// Conformité & Système
lbcftFormationDate: new FormControl(null),
pepStatut: new FormControl(false, Validators.required),
roleSysteme: new FormControl(null, Validators.required)
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
nom: this.modelData?.nom,
prenom: this.modelData?.prenom,
dateNaissance: this.datePipe.transform(this.modelData?.dateNaissance, 'yyyy-MM-dd'),
numeroCni: this.modelData?.numeroCni,
emailPro: this.modelData?.emailPro,
posId: this.modelData?.posId,
typCtrId: this.modelData?.typCtrId,
dateEmbauche: this.datePipe.transform(this.modelData?.dateEmbauche, 'yyyy-MM-dd'),
dateFinContrat: this.modelData?.dateFinContrat ? this.datePipe.transform(this.modelData.dateFinContrat, 'yyyy-MM-dd') : null,
salaireBase: this.modelData?.salaireBase,
agenceRattachementId: this.modelData?.agenceRattachementId,
statut: this.modelData?.statut,
lbcftFormationDate: this.modelData?.lbcftFormationDate ? this.datePipe.transform(this.modelData.lbcftFormationDate, 'yyyy-MM-dd') : null,
pepStatut: this.modelData?.pepStatut,
roleSysteme: this.modelData?.roleSysteme
});

// En mode édition, le statut peut être mis à jour, mais les données d'embauche sont généralement protégées
if (this.isEditMode) {
this.form.get('salaireBase')?.disable();
this.form.get('dateEmbauche')?.disable();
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
this.activeModal.close(formValue);
} else {
formValue.id = 'AG' + String(Math.floor(Math.random() * 100)).padStart(3, '0');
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
if (field?.hasError('email')) {
return 'Adresse e-mail invalide';
}
if (field?.hasError('min')) {
return 'Le salaire de base doit être supérieur au minimum';
}
return '';
}
}