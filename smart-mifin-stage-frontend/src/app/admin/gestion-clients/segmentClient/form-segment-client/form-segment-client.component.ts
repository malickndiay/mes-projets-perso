import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-segment-client',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-segment-client.component.html',
  styleUrls: ['./form-segment-client.component.scss'] // ✅ corrigé : styleUrl ➜ styleUrls
})
export class FormSegmentClientComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() segmentData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  criteresSegmentation = [
    { code: 'REVENU', libelle: 'Revenu' },
    { code: 'LOCALISATION', libelle: 'Localisation' },
    { code: 'ACTIVITE', libelle: 'Activité' },
    { code: 'FIDELITE', libelle: 'Fidélité' },
    { code: 'RISQUE', libelle: 'Risque' }
  ];

  statuts = [
    { code: 'ACTIF', libelle: 'Actif' },
    { code: 'INACTIF', libelle: 'Inactif' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.segmentData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      SegId: new FormControl({ value: null, disabled: true }),
      CodeSegment: new FormControl(null, [
        Validators.required,
        Validators.maxLength(20),
        Validators.pattern(/^[A-Z0-9_]+$/)
      ]),
      LibelleSegment: new FormControl(null, [
        Validators.required,
        Validators.maxLength(100)
      ]),
      DescriptionSegment: new FormControl(null, [
        Validators.maxLength(500)
      ]),
      CritereSegmentation: new FormControl('ACTIVITE', Validators.required),
      StatutSegment: new FormControl('ACTIF', Validators.required),
      DateCreation: new FormControl(this.formatDate(new Date()))
    });
  }

  private editForm() {
    this.form.patchValue({
      SegId: this.segmentData?.SegId,
      CodeSegment: this.segmentData?.CodeSegment,
      LibelleSegment: this.segmentData?.LibelleSegment,
      DescriptionSegment: this.segmentData?.DescriptionSegment,
      CritereSegmentation: this.segmentData?.CritereSegmentation,
      StatutSegment: this.segmentData?.StatutSegment,
      DateCreation: this.formatDate(this.segmentData?.DateCreation)
    });
  }

  private formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.getRawValue();

    if (!this.isEditMode && !formValue.CodeSegment) {
      formValue.CodeSegment = 'SEG' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    }

    formValue.DateCreation = new Date(formValue.DateCreation);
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
    if (field?.hasError('maxlength')) {
      const maxLength = field.errors?.['maxlength'].requiredLength;
      return `La longueur maximale est de ${maxLength} caractères`;
    }
    if (field?.hasError('pattern')) {
      return 'Le code doit contenir uniquement des lettres majuscules, chiffres et underscores';
    }
    return '';
  }
}
