import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-bic-consentement',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-bic-consentement.component.html',
styleUrls: ['./form-bic-consentement.component.scss']
})
export class FormBICConsentementComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false;
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

typesConsentement = ['Alimentation', 'Consultation', 'Alimentation & Consultation']; // BCC_TYPE

// MOCK: Clients disponibles pour le consentement
clientsMock = [
    { id: 'CLI001', nom: 'DIOP (Amadou)' },
    { id: 'CLI003', nom: 'BITEGHE (Physique)' },
    { id: 'CLI004', nom: 'ONANA (Haut Fonctionnaire)' },
    { id: 'CLI010', nom: 'GUEYE (Ousmane)' }
]; // Basé sur CLI_ID [5-7]

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
const now = this.datePipe.transform(new Date(), 'yyyy-MM-ddTHH:mm');
const expirationDefault = this.datePipe.transform(new Date(new Date().setFullYear(new Date().getFullYear() + 3)), 'yyyy-MM-dd');

if (this.isSearch) {
this.form = new FormGroup({
cliId: new FormControl(null),
bccType: new FormControl(null),
bccStatut: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
cliId: new FormControl(null, Validators.required),
bccType: new FormControl(null, Validators.required),
bccStatut: new FormControl(true, Validators.required), // Par défaut, on enregistre un consentement donné
bccDateObtention: new FormControl(now, Validators.required),
bccDateExpiration: new FormControl(expirationDefault),
bccJournalPisteAudit: new FormControl(null, Validators.required),
// Champ pour la révocation (uniquement en mode édition)
revocationJustification: new FormControl(null)
});
}
}

editForm() {
const dateObtention = this.modelData?.bccDateObtention instanceof Date 
    ? this.datePipe.transform(this.modelData.bccDateObtention, 'yyyy-MM-ddTHH:mm') 
    : this.modelData?.bccDateObtention;
const dateExpiration = this.modelData?.bccDateExpiration instanceof Date 
    ? this.datePipe.transform(this.modelData.bccDateExpiration, 'yyyy-MM-dd') 
    : null;

this.form.patchValue({
id: this.modelData?.id,
cliId: this.modelData?.cliId,
bccType: this.modelData?.bccType,
bccStatut: this.modelData?.bccStatut,
bccDateObtention: dateObtention,
bccDateExpiration: dateExpiration,
bccJournalPisteAudit: this.modelData?.bccJournalPisteAudit
});

// En mode édition (revocation/mise à jour), certains champs clés sont verrouillés
this.form.get('cliId')?.disable();
this.form.get('bccType')?.disable();
this.form.get('bccDateObtention')?.disable();
}

save() {
if (this.form.invalid && !this.isSearch) {
Object.keys(this.form.controls).forEach(key => {
this.form.get(key)?.markAsTouched();
});
return;
}
const formValue = this.form.getRawValue();

// Logique de révocation
if (this.modelData && this.isEditMode && formValue.bccStatut === false) {
    if (!formValue.revocationJustification) {
        alert("La révocation du consentement doit être justifiée.");
        return;
    }
    formValue.bccDateExpiration = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
    console.log(`Consentement BIC révoqué pour CLI: ${formValue.cliId}. Justification: ${formValue.revocationJustification}`);
}

if (!this.isSearch) {
    if (!this.isEditMode) {
        formValue.id = 'B' + String(Math.floor(Math.random() * 100)).padStart(3, '0');
    }
    this.activeModal.close(formValue);
} else {
    this.doSearch();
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