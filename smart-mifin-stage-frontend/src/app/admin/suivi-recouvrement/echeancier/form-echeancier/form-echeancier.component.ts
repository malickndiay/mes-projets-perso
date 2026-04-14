import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-form-echeancier',
  standalone:true,
  imports: [ CommonModule,
            ReactiveFormsModule
  ],
  templateUrl: './form-echeancier.component.html',
  styleUrl: './form-echeancier.component.scss'
})
export class FormEcheancierComponent {

  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() echeanceData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.initForm();
    if (this.echeanceData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      EchId: new FormControl({ value: null, disabled: true }),
      CreId: new FormControl(null, Validators.required),
      EchNumero: new FormControl(null, [Validators.required, Validators.min(1)]),
      EchDatePrevue: new FormControl(null, Validators.required),
      EchMontantTotal: new FormControl(null, [Validators.required, Validators.min(0)]),
      EchMontantCapital: new FormControl(null, [Validators.required, Validators.min(0)]),
      EchMontantInterets: new FormControl(null, [Validators.required, Validators.min(0)]),
      EchMontantFrais: new FormControl(0, Validators.min(0)),
      EchStatut: new FormControl('A_VENIR', Validators.required),
      EchDatePaiementEffectif: new FormControl(''),
      EchMontantPaye: new FormControl(0, Validators.min(0)),
      EchPenalites: new FormControl(0, Validators.min(0)),
      EchPisteAudit: new FormControl('')
    });

    // Calcul automatique du montant total
    this.form.get('EchMontantCapital')?.valueChanges.subscribe(() => this.calculateTotal());
    this.form.get('EchMontantInterets')?.valueChanges.subscribe(() => this.calculateTotal());
    this.form.get('EchMontantFrais')?.valueChanges.subscribe(() => this.calculateTotal());
  }

  private calculateTotal() {
    const capital = parseFloat(this.form.get('EchMontantCapital')?.value) || 0;
    const interets = parseFloat(this.form.get('EchMontantInterets')?.value) || 0;
    const frais = parseFloat(this.form.get('EchMontantFrais')?.value) || 0;
    const total = capital + interets + frais;
    this.form.patchValue({ EchMontantTotal: total.toFixed(2) }, { emitEvent: false });
  }

  private editForm() {
    this.form.patchValue({
      EchId: this.echeanceData?.EchId,
      CreId: this.echeanceData?.CreId,
      EchNumero: this.echeanceData?.EchNumero,
      EchDatePrevue: this.formatDate(this.echeanceData?.EchDatePrevue),
      EchMontantTotal: this.echeanceData?.EchMontantTotal,
      EchMontantCapital: this.echeanceData?.EchMontantCapital,
      EchMontantInterets: this.echeanceData?.EchMontantInterets,
      EchMontantFrais: this.echeanceData?.EchMontantFrais,
      EchStatut: this.echeanceData?.EchStatut,
      EchDatePaiementEffectif: this.formatDate(this.echeanceData?.EchDatePaiementEffectif),
      EchMontantPaye: this.echeanceData?.EchMontantPaye,
      EchPenalites: this.echeanceData?.EchPenalites,
      EchPisteAudit: this.echeanceData?.EchPisteAudit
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
    formValue.EchDatePrevue = new Date(formValue.EchDatePrevue);
    if (formValue.EchDatePaiementEffectif) {
      formValue.EchDatePaiementEffectif = new Date(formValue.EchDatePaiementEffectif);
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
