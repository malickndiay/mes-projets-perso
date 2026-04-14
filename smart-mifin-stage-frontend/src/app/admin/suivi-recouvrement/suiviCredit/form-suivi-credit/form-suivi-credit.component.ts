import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-form-suivi-credit',
  standalone:true,
  imports: [    CommonModule, ReactiveFormsModule
  ],
  templateUrl: './form-suivi-credit.component.html',
  styleUrl: './form-suivi-credit.component.scss'
})
export class FormSuiviCreditComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() suiviData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.suiviData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      ScmId: new FormControl({ value: null, disabled: true }),
      CptId: new FormControl(null, Validators.required),
      ScmDateSuivi: new FormControl(this.formatDate(new Date()), Validators.required),
      ScmSoldeDu: new FormControl(null, [Validators.required, Validators.min(0)]),
      ScmImpayePrincipal: new FormControl(null, [Validators.required, Validators.min(0)]),
      ScmImpayeInteret: new FormControl(null, [Validators.required, Validators.min(0)]),
      ScmJoursRetard: new FormControl(null, [Validators.required, Validators.min(0)]),
      ClrId: new FormControl(null, Validators.required),
      ScmStatutContentieux: new FormControl(false, Validators.required),
      ScmDateDernierPaiement: new FormControl(''),
      ScmTauxCouvertureGarantie: new FormControl(''),
      ProvId: new FormControl('')
    });

    // Calcul automatique du ratio de couverture (exemple)
    this.form.get('ScmSoldeDu')?.valueChanges.subscribe(() => this.calculateRatio());
  }

  private calculateRatio() {
    const soldeDu = parseFloat(this.form.get('ScmSoldeDu')?.value) || 0;
    if (soldeDu > 0) {
      // Exemple: valeur garantie estimée à 80% du solde
      const valeurGarantie = soldeDu * 0.8;
      const ratio = valeurGarantie / soldeDu;
      this.form.patchValue({
        ScmTauxCouvertureGarantie: ratio.toFixed(2)
      }, { emitEvent: false });
    }
  }

  private editForm() {
    this.form.patchValue({
      ScmId: this.suiviData?.ScmId,
      CptId: this.suiviData?.CptId,
      ScmDateSuivi: this.formatDate(this.suiviData?.ScmDateSuivi),
      ScmSoldeDu: this.suiviData?.ScmSoldeDu,
      ScmImpayePrincipal: this.suiviData?.ScmImpayePrincipal,
      ScmImpayeInteret: this.suiviData?.ScmImpayeInteret,
      ScmJoursRetard: this.suiviData?.ScmJoursRetard,
      ClrId: this.suiviData?.ClrId,
      ScmStatutContentieux: this.suiviData?.ScmStatutContentieux,
      ScmDateDernierPaiement: this.formatDate(this.suiviData?.ScmDateDernierPaiement),
      ScmTauxCouvertureGarantie: this.suiviData?.ScmTauxCouvertureGarantie,
      ProvId: this.suiviData?.ProvId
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
    formValue.ScmDateSuivi = new Date(formValue.ScmDateSuivi);
    if (formValue.ScmDateDernierPaiement) {
      formValue.ScmDateDernierPaiement = new Date(formValue.ScmDateDernierPaiement);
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
