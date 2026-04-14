import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-bic-interrogation',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './form-bic-interrogation.component.html',
styleUrls: ['./form-bic-interrogation.component.scss']
})
export class FormBICInterrogationComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false; // Consultation par défaut
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

statutsRetour = ['Succès', 'Échec (non trouvé)', 'Erreur Technique'];
avisConformite = ['Conforme', 'Incident Positif', 'Incident Négatif'];

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
cliId: new FormControl(null),
dcrId: new FormControl(null),
binAvisConformite: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
cliId: new FormControl({ value: null, disabled: true }),
dcrId: new FormControl({ value: null, disabled: true }),
referenceCredit: new FormControl({ value: null, disabled: true }),
binDateInterrogation: new FormControl({ value: null, disabled: true }),
binScoreRecueilli: new FormControl({ value: null, disabled: true }),
binStatutRetour: new FormControl({ value: null, disabled: true }),
binFichierRapport: new FormControl({ value: null, disabled: true }),
binAvisConformite: new FormControl({ value: null, disabled: true }),
});
}
}

editForm() {
const dateInterro = this.modelData?.binDateInterrogation instanceof Date 
    ? this.datePipe.transform(this.modelData.binDateInterrogation, 'short') 
    : this.modelData?.binDateInterrogation;

this.form.patchValue({
id: this.modelData?.id,
cliId: this.modelData?.cliId,
dcrId: this.modelData?.dcrId,
referenceCredit: this.modelData?.referenceCredit,
binDateInterrogation: dateInterro,
binScoreRecueilli: this.modelData?.binScoreRecueilli,
binStatutRetour: this.modelData?.binStatutRetour,
binFichierRapport: this.modelData?.binFichierRapport,
binAvisConformite: this.modelData?.binAvisConformite,
});
}

doSearch() {
this.search.emit(this.form.value);
}

close() {
this.activeModal.dismiss('cancel');
}

isIncidentNegatif(): boolean {
    return this.modelData?.binAvisConformite === 'Incident Négatif';
}
}