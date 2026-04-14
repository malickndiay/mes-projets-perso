import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-conges-absences',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-conges-absences.component.html',
styleUrls: ['./form-conges-absences.component.scss']
})
export class FormCongesAbsencesComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false; // Mode consultation/approbation
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

employes = [
{ id: 'AG001', nom: 'SARR (Agent de Crédit)', solde: 22 },
{ id: 'AG002', nom: 'DIOP (Chef d\'Agence)', solde: 10 },
{ id: 'AG003', nom: 'ZAMBO (Resp. Conformité)', solde: 25 }
];

typesConges = [
{ id: 1, nom: 'Congé Annuel' }, // Basé sur jeu de données [3]
{ id: 2, nom: 'Congé Exceptionnel' },
{ id: 3, nom: 'Maladie' }
]; // Basé sur P.28. TYPES_CONGÉS [6]

statuts = ['Soumis', 'Approuvé', 'Refusé', 'Annulé']; // CGA_STATUT [3]

approbateurs = [
{ id: 501, nom: 'Superviseur KANE' },
{ id: 502, nom: 'DRH WADE' },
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
typCgeId: new FormControl(null),
cgaStatut: new FormControl(null),
cgaDateDebutMin: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
perId: new FormControl(null, Validators.required),
typCgeId: new FormControl(null, Validators.required),
cgaDateDebut: new FormControl(today, Validators.required),
cgaDateFin: new FormControl(null, Validators.required),
cgaNombreJours: new FormControl({ value: 0, disabled: true }), // Calculé
cgaSoldeDisponible: new FormControl({ value: 0, disabled: true }), // Récupéré
cgaStatut: new FormControl('Soumis'), // Par défaut
cgaUtilisateurApprobateur: new FormControl(null)
});

// Écoute des changements pour les dates et l'employé
this.form.get('perId')?.valueChanges.subscribe(perId => this.updateSoldeDisponible(perId));
this.form.get('cgaDateDebut')?.valueChanges.subscribe(() => this.calculateNombreJours());
this.form.get('cgaDateFin')?.valueChanges.subscribe(() => this.calculateNombreJours());

if (this.isEditMode) {
this.form.get('cgaStatut')?.enable();
this.form.get('cgaUtilisateurApprobateur')?.enable();
// Les champs de demande sont désactivés pour la relecture
this.form.get('perId')?.disable();
this.form.get('typCgeId')?.disable();
this.form.get('cgaDateDebut')?.disable();
this.form.get('cgaDateFin')?.disable();
}
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
perId: this.modelData?.perId,
typCgeId: this.modelData?.typCgeId,
cgaDateDebut: this.datePipe.transform(this.modelData?.cgaDateDebut, 'yyyy-MM-dd'),
cgaDateFin: this.datePipe.transform(this.modelData?.cgaDateFin, 'yyyy-MM-dd'),
cgaNombreJours: this.modelData?.cgaNombreJours,
cgaSoldeDisponible: this.modelData?.cgaSoldeDisponible,
cgaStatut: this.modelData?.cgaStatut,
cgaUtilisateurApprobateur: this.modelData?.cgaUtilisateurApprobateur
});
}

updateSoldeDisponible(perId: string) {
const employe = this.employes.find(e => e.id === perId);
this.form.get('cgaSoldeDisponible')?.setValue(employe ? employe.solde : 0, { emitEvent: false });
}

calculateNombreJours() {
const dateDebut = this.form.get('cgaDateDebut')?.value;
const dateFin = this.form.get('cgaDateFin')?.value;

if (dateDebut && dateFin) {
const start = new Date(dateDebut);
const end = new Date(dateFin);

if (end >= start) {
// Calcul simplifié des jours ouvrables (hors weekends pour l'exemple)
const timeDiff = Math.abs(end.getTime() - start.getTime());
const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
// Simulation d'un calcul de jours ouvrables (complexité réelle à implémenter dans le backend)
const joursOuvrables = Math.max(1, diffDays - Math.floor(diffDays / 7) * 2);

this.form.get('cgaNombreJours')?.setValue(joursOuvrables);
} else {
this.form.get('cgaNombreJours')?.setValue(0);
}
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
// L'agent RH valide l'approbation/refus
this.activeModal.close(formValue);
} else {
// Soumission d'une nouvelle demande
formValue.id = 'CG' + String(Math.floor(Math.random() * 100)).padStart(3, '0');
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