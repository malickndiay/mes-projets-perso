import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-bic-alimentation-flux',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-bic-alimentation-flux.component.html',
styleUrls: ['./form-bic-alimentation-flux.component.scss']
})
export class FormBICAlimentationFluxComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false; // Mode de suivi/remédiation
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

statuts = ['Envoyé', 'Reçu', 'Rejets en Attente de Correction', 'Validé Intégralement']; // BAF_STATUT

agentsConformite = [
    { id: 3, nom: 'ZAMBO (Responsable Conformité)' }, // AG003 [4]
    { id: 4, nom: 'Analyste BIC' }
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
bafPeriode: new FormControl(null),
bafStatut: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
bafPeriode: new FormControl({ value: null, disabled: true }),
bafDateEnvoi: new FormControl({ value: null, disabled: true }),
bafNbEnregistrements: new FormControl({ value: null, disabled: true }),
bafNbRejets: new FormControl({ value: null, disabled: true }),
bafFichierLog: new FormControl({ value: null, disabled: true }),
bafAgentResponsable: new FormControl({ value: null, disabled: !this.isEditMode }), // Modifiable
bafStatut: new FormControl({ value: null, disabled: !this.isEditMode }), // Modifiable pour les rejets
rapportCorrection: new FormControl(null) // Champ de suivi non persistant dans 8.10
});
}
}

editForm() {
const datePeriode = this.modelData?.bafPeriode instanceof Date 
    ? this.datePipe.transform(this.modelData.bafPeriode, 'yyyy-MM-dd') 
    : this.modelData?.bafPeriode;
const dateEnvoi = this.modelData?.bafDateEnvoi instanceof Date 
    ? this.datePipe.transform(this.modelData.bafDateEnvoi, 'short') 
    : this.modelData?.bafDateEnvoi;

this.form.patchValue({
id: this.modelData?.id,
bafPeriode: datePeriode,
bafDateEnvoi: dateEnvoi,
bafNbEnregistrements: this.modelData?.bafNbEnregistrements,
bafNbRejets: this.modelData?.bafNbRejets,
bafFichierLog: this.modelData?.bafFichierLog,
bafAgentResponsable: this.modelData?.bafAgentResponsable,
bafStatut: this.modelData?.bafStatut
});

// Verrouiller les champs si le flux est déjà validé
if (this.modelData?.bafStatut === 'Validé Intégralement') {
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

// Logique de remédiation des rejets
if (formValue.bafStatut === 'Validé Intégralement' && this.modelData?.bafNbRejets > 0) {
    if (!formValue.rapportCorrection) {
        alert("La clôture d'un flux avec rejets nécessite une justification de correction.");
        return;
    }
    console.log(`Clôture du flux ${this.modelData.id} après correction des ${this.modelData.bafNbRejets} rejets.`);
}

this.activeModal.close(formValue);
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

getAgentNom(id: number): string {
    const agent = this.agentsConformite.find(a => a.id === id);
    return agent ? agent.nom : 'N/A';
}

hasRejections(): boolean {
    return this.modelData?.bafNbRejets > 0;
}
}