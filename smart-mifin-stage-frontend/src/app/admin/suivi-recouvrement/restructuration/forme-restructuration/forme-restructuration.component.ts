import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-forme-restructuration',
  standalone:true,
  imports: [ CommonModule, ReactiveFormsModule],
  templateUrl: './forme-restructuration.component.html',
  styleUrl: './forme-restructuration.component.scss'
})
export class FormeRestructurationComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() restructurationData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.restructurationData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      RctId: new FormControl({ value: null, disabled: true }),
      CptId: new FormControl(null, Validators.required),
      PrdIdOrigine: new FormControl(null, Validators.required),
      TypRctId: new FormControl(null, Validators.required),
      RctDateAccord: new FormControl(this.formatDate(new Date()), Validators.required),
      RctDureeSuppl: new FormControl(''),
      RctTauxModifie: new FormControl(''),
      RctNouvelEcheancier: new FormControl(''),
      RctStatut: new FormControl('EN_COURS', Validators.required),
      DcrIdNouvelleDemande: new FormControl(''),
      RctMotif: new FormControl(''),
      RctConditions: new FormControl(''),
      RctAgentResponsable: new FormControl(null, Validators.required),
      RctDateCreation: new FormControl(this.formatDateTime(new Date()), Validators.required)
    });
  }

  private editForm() {
    this.form.patchValue({
      RctId: this.restructurationData?.RctId,
      CptId: this.restructurationData?.CptId,
      PrdIdOrigine: this.restructurationData?.PrdIdOrigine,
      TypRctId: this.restructurationData?.TypRctId,
      RctDateAccord: this.formatDate(this.restructurationData?.RctDateAccord),
      RctDureeSuppl: this.restructurationData?.RctDureeSuppl,
      RctTauxModifie: this.restructurationData?.RctTauxModifie,
      RctNouvelEcheancier: this.restructurationData?.RctNouvelEcheancier,
      RctStatut: this.restructurationData?.RctStatut,
      DcrIdNouvelleDemande: this.restructurationData?.DcrIdNouvelleDemande,
      RctMotif: this.restructurationData?.RctMotif,
      RctConditions: this.restructurationData?.RctConditions,
      RctAgentResponsable: this.restructurationData?.RctAgentResponsable,
      RctDateCreation: this.formatDateTime(this.restructurationData?.RctDateCreation)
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
    formValue.RctDateAccord = new Date(formValue.RctDateAccord);
    formValue.RctDateCreation = new Date(formValue.RctDateCreation);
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
      return 'La valeur doit être inférieure à 100';
    }
    return '';
  }

}
