import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-form-action-recouvrement',
  standalone:true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-action-recouvrement.component.html',
  styleUrl: './form-action-recouvrement.component.scss'
})
export class FormActionRecouvrementComponent {

  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() actionData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.actionData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      AcrId: new FormControl({ value: null, disabled: true }),
      CptId: new FormControl(null, Validators.required),
      NivRecId: new FormControl(null, Validators.required),
      AcrDateAction: new FormControl(this.formatDateTime(new Date()), Validators.required),
      AcrType: new FormControl(null, Validators.required),
      AcrStatut: new FormControl('EN_COURS', Validators.required),
      AcrDescription: new FormControl(null, Validators.required),
      AcrGeolocalisation: new FormControl(''),
      AcrAgentId: new FormControl(null, Validators.required),
      PpaId: new FormControl(''),
      AcrMontantRecupere: new FormControl(''),
      AcrProchaineAction: new FormControl(''),
      AcrDateCreation: new FormControl(this.formatDateTime(new Date()), Validators.required),
      AcrCreateurId: new FormControl(null, Validators.required)
    });
  }

  private editForm() {
    this.form.patchValue({
      AcrId: this.actionData?.AcrId,
      CptId: this.actionData?.CptId,
      NivRecId: this.actionData?.NivRecId,
      AcrDateAction: this.formatDateTime(this.actionData?.AcrDateAction),
      AcrType: this.actionData?.AcrType,
      AcrStatut: this.actionData?.AcrStatut,
      AcrDescription: this.actionData?.AcrDescription,
      AcrGeolocalisation: this.actionData?.AcrGeolocalisation,
      AcrAgentId: this.actionData?.AcrAgentId,
      PpaId: this.actionData?.PpaId,
      AcrMontantRecupere: this.actionData?.AcrMontantRecupere,
      AcrProchaineAction: this.actionData?.AcrProchaineAction,
      AcrDateCreation: this.formatDateTime(this.actionData?.AcrDateCreation),
      AcrCreateurId: this.actionData?.AcrCreateurId
    });
  }

  private formatDateTime(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.getRawValue();
    formValue.AcrDateAction = new Date(formValue.AcrDateAction);
    formValue.AcrDateCreation = new Date(formValue.AcrDateCreation);
    this.activeModal.close(formValue);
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
    return '';
  }

}
