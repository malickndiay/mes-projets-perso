import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-violation-regle-controle',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-violation-regle-controle.component.html',
styleUrls: ['./form-violation-regle-controle.component.scss']
})
export class FormViolationRegleControleComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

modulesSource = ['Caisse', 'Crédit', 'KYC', 'Comptabilité', 'Ressources Humaines'];
gravites = ['Mineure', 'Modérée', 'Majeure'];
statuts = ['Ouverte', 'En Cours de Remédiation', 'Clôturée'];

// Simuler les agents 7.01 et les règles P.32
agents = [
{ id: 201, nom: 'SARR (Agent de Crédit)' }, // Utilisé dans JDD 7.01 [10]
{ id: 305, nom: 'Diouf (Chef d\'Agence)' }, // Simulé comme superviseur
{ id: 501, nom: 'SOW (Caissier)' } // Simulé
];

reglesControle = [
{ id: 10, nom: 'Double Validation Décaissement > 1M' },
{ id: 25, nom: 'Rafraîchissement KYC Expiré' },
{ id: 5, nom: 'Plafond Caisse Dépassé' }
];

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
const now = this.datePipe.transform(new Date(), 'yyyy-MM-ddTHH:mm');

if (this.isSearch) {
this.form = new FormGroup({
conIntId: new FormControl(null),
vrcGravite: new FormControl(null),
vrcStatut: new FormControl(null),
vrcAgentResponsableId: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
conIntId: new FormControl({ value: null, disabled: true }),
vrcDateDetection: new FormControl({ value: now, disabled: true }),
vrcDescription: new FormControl({ value: null, disabled: true }), // La description initiale est non modifiable
vrcModuleSource: new FormControl({ value: null, disabled: true }),
vrcGravite: new FormControl(null, Validators.required),
vrcAgentResponsableId: new FormControl(null, Validators.required),

// Champs de Remédiation/Suivi
vrcActionCorrectriceId: new FormControl(null),
vrcStatut: new FormControl('Ouverte', Validators.required),
remarqueRemediation: new FormControl(null) // Champ temporaire pour le suivi
});
}
}

editForm() {
const dateDetection = this.modelData?.vrcDateDetection instanceof Date
    ? this.datePipe.transform(this.modelData.vrcDateDetection, 'yyyy-MM-ddTHH:mm')
    : this.modelData?.vrcDateDetection;

this.form.patchValue({
id: this.modelData?.id,
conIntId: this.modelData?.conIntId,
vrcDateDetection: dateDetection,
vrcDescription: this.modelData?.vrcDescription,
vrcModuleSource: this.modelData?.vrcModuleSource,
vrcGravite: this.modelData?.vrcGravite,
vrcAgentResponsableId: this.modelData?.vrcAgentResponsableId,
vrcActionCorrectriceId: this.modelData?.vrcActionCorrectriceId,
vrcStatut: this.modelData?.vrcStatut,
});

// Verrouiller les champs si la violation est Clôturée
if (this.modelData?.vrcStatut === 'Clôturée') {
    this.form.disable();
}
}

save() {
if (this.form.invalid && !this.isSearch) {
Object.keys(this.form.controls).forEach(key => {
this.form.get(key)?.markAsTouched();
});
return;
}
const formValue = this.form.getRawValue();

// Logique pour mettre à jour le statut
if (formValue.vrcStatut === 'Clôturée' && !formValue.remarqueRemediation) {
    alert("Veuillez fournir un rapport de remédiation avant de clôturer.");
    return;
}

if (this.isEditMode) {
    // Simuler l'enregistrement du rapport de remédiation
    console.log("Rapport de remédiation/Clôture:", formValue.remarqueRemediation);
    this.activeModal.close({ ...formValue, remediationRapport: formValue.remarqueRemediation });
} else {
    // La création manuelle est rare, mais possible pour l'audit
    formValue.id = 'V' + String(Math.floor(Math.random() * 100)).padStart(3, '0');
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

getNomRegle(id: number): string {
    const regle = this.reglesControle.find(r => r.id === id);
    return regle ? regle.nom : 'Règle Inconnue';
}
}