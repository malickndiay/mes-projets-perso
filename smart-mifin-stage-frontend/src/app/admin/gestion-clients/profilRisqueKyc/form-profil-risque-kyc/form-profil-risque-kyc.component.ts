import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-form-profil-risque-kyc',
  standalone:true,
  imports: [
    CommonModule, ReactiveFormsModule
  ],
  templateUrl: './form-profil-risque-kyc.component.html',
  styleUrl: './form-profil-risque-kyc.component.scss'
})
export class FormProfilRisqueKycComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() profilData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  categories = [
    { code: 'FAIBLE', libelle: 'Faible' },
    { code: 'MOYEN', libelle: 'Moyen' },
    { code: 'ELEVE', libelle: 'Élevé' }
  ];

  statutsKyc = [
    { code: 1, libelle: 'En attente' },
    { code: 2, libelle: 'Validé' },
    { code: 3, libelle: 'Rejeté' },
    { code: 4, libelle: 'En cours' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.profilData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      PrfRisqueId: new FormControl({ value: null, disabled: true }),
      CliId: new FormControl(null, Validators.required),
      SttKycId: new FormControl(null, Validators.required),
      PrfScoreRisque: new FormControl(null, [Validators.required, Validators.min(1), Validators.max(10)]),
      PrfCategorieRisque: new FormControl('FAIBLE', Validators.required),
      PrfDateEvaluation: new FormControl(this.formatDate(new Date()), Validators.required),
      PrfProchaineRevue: new FormControl(null, Validators.required),
      PrfMotifNonConformite: new FormControl(''),
      PrfFiltrageSanctions: new FormControl(false, Validators.required),
      PrfMesuresRenforcees: new FormControl(false, Validators.required)
    });
  }

  private editForm() {
    this.form.patchValue({
      PrfRisqueId: this.profilData?.PrfRisqueId,
      CliId: this.profilData?.CliId,
      SttKycId: this.profilData?.SttKycId,
      PrfScoreRisque: this.profilData?.PrfScoreRisque,
      PrfCategorieRisque: this.profilData?.PrfCategorieRisque,
      PrfDateEvaluation: this.formatDate(this.profilData?.PrfDateEvaluation),
      PrfProchaineRevue: this.formatDate(this.profilData?.PrfProchaineRevue),
      PrfMotifNonConformite: this.profilData?.PrfMotifNonConformite,
      PrfFiltrageSanctions: this.profilData?.PrfFiltrageSanctions,
      PrfMesuresRenforcees: this.profilData?.PrfMesuresRenforcees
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
    formValue.PrfDateEvaluation = new Date(formValue.PrfDateEvaluation);
    formValue.PrfProchaineRevue = new Date(formValue.PrfProchaineRevue);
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
    if (field?.hasError('min') || field?.hasError('max')) {
      return 'Le score doit être entre 1 et 10';
    }
    return '';
  }

}
