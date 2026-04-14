import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-form-promesse-paiement',
  standalone:true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './form-promesse-paiement.component.html',
  styleUrl: './form-promesse-paiement.component.scss'
})
export class FormPromessePaiementComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() promesseData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.promesseData && this.isEditMode) {
      this.editForm();
    }

    // Surveiller les changements de statut pour afficher/masquer les champs de réalisation
    this.form.get('PpaStatut')?.valueChanges.subscribe(value => {
      this.toggleRealisationFields(value === 'TENUE');
    });
  }

  private initForm() {
    const now = new Date();

    this.form = new FormGroup({
      PpaId: new FormControl({ value: null, disabled: true }),
      CptId: new FormControl('', Validators.required),
      PpaDateEngagement: new FormControl(this.formatDateTime(now), Validators.required),
      PpaDatePrevue: new FormControl(this.formatDate(this.getNextWeekDate()), Validators.required),
      PpaMontantPromis: new FormControl('', [Validators.required, Validators.min(0)]),
      PpaStatut: new FormControl('EN_ATTENTE', Validators.required),
      PpaDateRealisation: new FormControl(''),
      PpaMontantEffectif: new FormControl('', Validators.min(0)),
      PpaAgentId: new FormControl('', Validators.required),
      PpaModePaiement: new FormControl(''),
      PpaCommentaires: new FormControl(''),
      AcrId: new FormControl(''),
      PpaDateCreation: new FormControl(this.formatDateTime(now)),
      PpaAlerteJoursAvant: new FormControl(2, [Validators.min(0), Validators.max(30)])
    });

    // Masquer les champs de réalisation par défaut
    this.toggleRealisationFields(false);
  }

  private editForm() {
    this.form.patchValue({
      PpaId: this.promesseData?.PpaId,
      CptId: this.promesseData?.CptId,
      PpaDateEngagement: this.formatDateTime(this.promesseData?.PpaDateEngagement),
      PpaDatePrevue: this.formatDate(this.promesseData?.PpaDatePrevue),
      PpaMontantPromis: this.promesseData?.PpaMontantPromis,
      PpaStatut: this.promesseData?.PpaStatut,
      PpaDateRealisation: this.formatDateTime(this.promesseData?.PpaDateRealisation),
      PpaMontantEffectif: this.promesseData?.PpaMontantEffectif,
      PpaAgentId: this.promesseData?.PpaAgentId,
      PpaModePaiement: this.promesseData?.PpaModePaiement,
      PpaCommentaires: this.promesseData?.PpaCommentaires,
      AcrId: this.promesseData?.AcrId,
      PpaDateCreation: this.formatDateTime(this.promesseData?.PpaDateCreation),
      PpaAlerteJoursAvant: this.promesseData?.PpaAlerteJoursAvant || 2
    });

    // Afficher les champs de réalisation si le statut est TENUE
    this.toggleRealisationFields(this.promesseData?.PpaStatut === 'TENUE');
  }

  private toggleRealisationFields(show: boolean) {
    const realisationFields = ['PpaDateRealisation', 'PpaMontantEffectif'];
    realisationFields.forEach(field => {
      const control = this.form.get(field);
      if (control) {
        if (show) {
          control.setValidators(Validators.required);
        } else {
          control.clearValidators();
          // Conserver la validation min pour PpaMontantEffectif
          if (field === 'PpaMontantEffectif') {
            control.setValidators(Validators.min(0));
          }
        }
        control.updateValueAndValidity();
      }
    });
  }

  private getNextWeekDate(): Date {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date;
  }

  private formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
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
    formValue.PpaDateEngagement = new Date(formValue.PpaDateEngagement);
    formValue.PpaDatePrevue = new Date(formValue.PpaDatePrevue);

    if (formValue.PpaDateRealisation) {
      formValue.PpaDateRealisation = new Date(formValue.PpaDateRealisation);
    }

    if (formValue.PpaDateCreation) {
      formValue.PpaDateCreation = new Date(formValue.PpaDateCreation);
    }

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
    if (field?.hasError('max')) {
      return 'La valeur ne peut pas dépasser 30';
    }
    return '';
  }

}
