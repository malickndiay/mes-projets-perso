import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
selector: 'app-form-ratios-prudentiels-calcul',
standalone: true,
imports: [CommonModule, ReactiveFormsModule, DecimalPipe],
templateUrl: './form-ratios-prudentiels-calcul.component.html',
styleUrls: ['./form-ratios-prudentiels-calcul.component.scss']
})
export class FormRatiosPrudentielsCalculComponent implements OnInit {
activeModal = inject(NgbActiveModal);
datePipe = inject(DatePipe);
form!: FormGroup;
@Input() isSearch: boolean = false;
@Input() modelData: any;
@Input() isEditMode: boolean = false; // Consultation par défaut
@Output() search: EventEmitter<any> = new EventEmitter();
@Output() submit: EventEmitter<any> = new EventEmitter();

statuts = ['Conforme', 'Alerte', 'Non Conforme (Violation)'];

ngOnInit() {
this.initForm();
if (this.modelData) {
this.editForm();
}
}

initForm() {
if (this.isSearch) {
this.form = new FormGroup({
ratId: new FormControl(null),
rpcDateCalculMin: new FormControl(null),
rpcStatutConforme: new FormControl(null)
});
} else {
this.form = new FormGroup({
id: new FormControl({ value: null, disabled: true }),
nomRatio: new FormControl({ value: null, disabled: true }),
rpcDateCalcul: new FormControl({ value: null, disabled: true }),
rpcValeurCalculee: new FormControl({ value: null, disabled: true }),
rpcSeuilMinRegle: new FormControl({ value: null, disabled: true }),
rpcSeuilMaxRegle: new FormControl({ value: null, disabled: true }),
rpcStatutConforme: new FormControl({ value: null, disabled: true }),
rpcDifférenceSeuil: new FormControl({ value: null, disabled: true }),
rpcPisteAudit: new FormControl({ value: null, disabled: true }),
});
}
}

editForm() {
this.form.patchValue({
id: this.modelData?.id,
nomRatio: this.modelData?.nomRatio,
rpcDateCalcul: this.datePipe.transform(this.modelData?.rpcDateCalcul, 'fullDate'),
rpcValeurCalculee: this.modelData?.rpcValeurCalculee,
rpcSeuilMinRegle: this.modelData?.rpcSeuilMinRegle,
rpcSeuilMaxRegle: this.modelData?.rpcSeuilMaxRegle,
rpcStatutConforme: this.modelData?.rpcStatutConforme,
rpcDifférenceSeuil: this.modelData?.rpcDifférenceSeuil,
rpcPisteAudit: this.modelData?.rpcPisteAudit,
});
}

doSearch() {
this.search.emit(this.form.value);
}

close() {
this.activeModal.dismiss('cancel');
}

isViolation(): boolean {
return this.modelData?.rpcStatutConforme === 'Non Conforme (Violation)';
}

getStatutClass(statut: string): string {
const classes: { [key: string]: string } = {
'Conforme': 'text-success',
'Alerte': 'text-warning',
'Non Conforme (Violation)': 'text-danger',
};
return classes[statut] || 'text-secondary';
}
}