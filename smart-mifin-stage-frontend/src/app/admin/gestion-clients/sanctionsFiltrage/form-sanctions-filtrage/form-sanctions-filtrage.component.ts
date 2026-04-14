import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-form-sanctions-filtrage',
  standalone:true,
  imports: [
    CommonModule, ReactiveFormsModule

  ],
  templateUrl: './form-sanctions-filtrage.component.html',
  styleUrl: './form-sanctions-filtrage.component.scss'
})
export class FormSanctionsFiltrageComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() sanctionsData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.sanctionsData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      SncId: new FormControl({ value: null, disabled: true }),
      CliId: new FormControl(null, Validators.required),
      SncDateFiltrage: new FormControl(this.formatDateTime(new Date()), Validators.required),
      SncListeUtilisee: new FormControl(null, Validators.required),
      SncResultat: new FormControl(null, Validators.required),
      SncMatchDetail: new FormControl(''),
      SncActionPrise: new FormControl(''),
      SncPisteAudit: new FormControl(null, Validators.required)
    });
  }

  private editForm() {
    this.form.patchValue({
      SncId: this.sanctionsData?.SncId,
      CliId: this.sanctionsData?.CliId,
      SncDateFiltrage: this.formatDateTime(this.sanctionsData?.SncDateFiltrage),
      SncListeUtilisee: this.sanctionsData?.SncListeUtilisee,
      SncResultat: this.sanctionsData?.SncResultat,
      SncMatchDetail: this.sanctionsData?.SncMatchDetail,
      SncActionPrise: this.sanctionsData?.SncActionPrise,
      SncPisteAudit: this.sanctionsData?.SncPisteAudit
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
    formValue.SncDateFiltrage = new Date(formValue.SncDateFiltrage);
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
    return '';
  }

}
