import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-form-realisation-garantie',
  standalone:true,
  imports: [
      CommonModule, ReactiveFormsModule
  ],
  templateUrl: './form-realisation-garantie.component.html',
  styleUrl: './form-realisation-garantie.component.scss'
})
export class FormRealisationGarantieComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;
  selectedFile: File | null = null;

  @Input() realisationData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.realisationData && this.isEditMode) {
      this.editForm();
    }

    // Surveiller les changements de statut pour afficher/masquer les champs de résultats
    this.form.get('RlgStatut')?.valueChanges.subscribe(value => {
      this.toggleResultFields(this.shouldShowResultFields(value));
    });
  }

  private initForm() {
    this.form = new FormGroup({
      RlgId: new FormControl({ value: null, disabled: true }),
      GptId: new FormControl(null, Validators.required),
      DcoId: new FormControl(''),
      RlgDateLancement: new FormControl(this.formatDate(new Date()), Validators.required),
      RlgValeurRecuperee: new FormControl(''),
      RlgCoutsVente: new FormControl(''),
      RlgDateFin: new FormControl(''),
      RlgStatut: new FormControl('EN_COURS_VENTE', Validators.required),
      RlgJustificatifVente: new FormControl(''),
      RlgModeRealisation: new FormControl(''),
      RlgCommentaires: new FormControl(''),
      RlgAgentResponsable: new FormControl(null, Validators.required)
    });

    // Masquer les champs de résultats par défaut
    this.toggleResultFields(false);
  }

  private editForm() {
    this.form.patchValue({
      RlgId: this.realisationData?.RlgId,
      GptId: this.realisationData?.GptId,
      DcoId: this.realisationData?.DcoId,
      RlgDateLancement: this.formatDate(this.realisationData?.RlgDateLancement),
      RlgValeurRecuperee: this.realisationData?.RlgValeurRecuperee,
      RlgCoutsVente: this.realisationData?.RlgCoutsVente,
      RlgDateFin: this.formatDate(this.realisationData?.RlgDateFin),
      RlgStatut: this.realisationData?.RlgStatut,
      RlgJustificatifVente: this.realisationData?.RlgJustificatifVente,
      RlgModeRealisation: this.realisationData?.RlgModeRealisation,
      RlgCommentaires: this.realisationData?.RlgCommentaires,
      RlgAgentResponsable: this.realisationData?.RlgAgentResponsable
    });

    // Afficher les champs de résultats si nécessaire
    this.toggleResultFields(this.shouldShowResultFields(this.realisationData?.RlgStatut));
  }

  private shouldShowResultFields(statut: string): boolean {
    return statut === 'VENDU' || statut === 'ECHEC_REALISATION';
  }

  showResultFields(): boolean {
    const currentStatut = this.form.get('RlgStatut')?.value;
    return this.shouldShowResultFields(currentStatut);
  }

  private toggleResultFields(show: boolean) {
    const resultFields = ['RlgValeurRecuperee', 'RlgCoutsVente', 'RlgDateFin'];
    resultFields.forEach(field => {
      const control = this.form.get(field);
      if (control) {
        if (show) {
          // Pour VENDU, certains champs pourraient être requis
          if (field === 'RlgValeurRecuperee' && this.form.get('RlgStatut')?.value === 'VENDU') {
            control.setValidators(Validators.required);
          } else {
            control.clearValidators();
          }
        } else {
          control.clearValidators();
        }
        control.updateValueAndValidity();
      }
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

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.form.patchValue({
        RlgJustificatifVente: file.name
      });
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
    formValue.RlgDateLancement = new Date(formValue.RlgDateLancement);
    if (formValue.RlgDateFin) {
      formValue.RlgDateFin = new Date(formValue.RlgDateFin);
    }

    // Ajouter le fichier sélectionné si présent
    if (this.selectedFile) {
      formValue.selectedFile = this.selectedFile;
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
    return '';
  }

}
