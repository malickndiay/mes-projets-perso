import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-form-docier-contencieux',
  standalone:true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-docier-contencieux.component.html',
  styleUrl: './form-docier-contencieux.component.scss'
})
export class FormDocierContencieuxComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;
  selectedFile: File | null = null;

  @Input() dossierData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.dossierData && this.isEditMode) {
      this.editForm();
    }

    // Surveiller les changements de statut pour afficher/masquer les champs de clôture
    this.form.get('DcoStatut')?.valueChanges.subscribe(value => {
      this.toggleClotureFields(value === 'CLOTURE');
    });
  }

  private initForm() {
    this.form = new FormGroup({
      DcoId: new FormControl({ value: null, disabled: true }),
      CptId: new FormControl(null, Validators.required),
      DcoDateOuverture: new FormControl(this.formatDate(new Date()), Validators.required),
      DcoStatut: new FormControl('PROCEDURE_JUDICIAIRE_EN_COURS', Validators.required),
      DcoAvocatHuissier: new FormControl(''),
      DcoReferenceJugement: new FormControl(''),
      DcoCoutLegal: new FormControl(''),
      DcoDateCloture: new FormControl(''),
      DcoMotifCloture: new FormControl(''),
      DcoDocumentReference: new FormControl(''),
      DcoAgentResponsable: new FormControl(null, Validators.required)
    });

    // Masquer les champs de clôture par défaut
    this.toggleClotureFields(false);
  }

  private editForm() {
    this.form.patchValue({
      DcoId: this.dossierData?.DcoId,
      CptId: this.dossierData?.CptId,
      DcoDateOuverture: this.formatDate(this.dossierData?.DcoDateOuverture),
      DcoStatut: this.dossierData?.DcoStatut,
      DcoAvocatHuissier: this.dossierData?.DcoAvocatHuissier,
      DcoReferenceJugement: this.dossierData?.DcoReferenceJugement,
      DcoCoutLegal: this.dossierData?.DcoCoutLegal,
      DcoDateCloture: this.formatDate(this.dossierData?.DcoDateCloture),
      DcoMotifCloture: this.dossierData?.DcoMotifCloture,
      DcoDocumentReference: this.dossierData?.DcoDocumentReference,
      DcoAgentResponsable: this.dossierData?.DcoAgentResponsable
    });

    // Afficher les champs de clôture si le statut est CLOTURE
    this.toggleClotureFields(this.dossierData?.DcoStatut === 'CLOTURE');
  }

  private toggleClotureFields(show: boolean) {
    const clotureFields = ['DcoDateCloture', 'DcoMotifCloture'];
    clotureFields.forEach(field => {
      const control = this.form.get(field);
      if (control) {
        if (show) {
          control.setValidators(Validators.required);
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
        DcoDocumentReference: file.name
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
    formValue.DcoDateOuverture = new Date(formValue.DcoDateOuverture);
    if (formValue.DcoDateCloture) {
      formValue.DcoDateCloture = new Date(formValue.DcoDateCloture);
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
