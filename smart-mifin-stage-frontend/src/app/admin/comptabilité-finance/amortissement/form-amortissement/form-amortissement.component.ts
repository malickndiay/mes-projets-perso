import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-amortissement',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-amortissement.component.html',
  styleUrl: './form-amortissement.component.scss'
})
export class FormAmortissementComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;
  @Input() isSearch: boolean = false;
  @Input() amortData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  typesAmortissement = [
    { code: 'Linéaire', libelle: 'Linéaire' }, // AMH_TYPE [2]
    { code: 'Dégressif', libelle: 'Dégressif' },
    { code: 'Exceptionnel', libelle: 'Exceptionnel' }
  ];

  // Mock list of active immobilisations (must be retrieved from a service in a real application)
  immobilisations = [
    { id: 'IM001', nom: 'Serveur Principal' },
    { id: 'IM002', nom: 'Mobilier Bureau A1' },
    { id: 'IM004', nom: 'Ordinateur Portable Agent 105' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.amortData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    // Dans le contexte d'une dotation manuelle ou d'une modification historique
    if (this.isSearch) {
      this.form = new FormGroup({
        immobilisationId: new FormControl(null),
        dateComptableMin: new FormControl(null),
        type: new FormControl(null),
      });
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        immobilisationId: new FormControl(null, Validators.required), // IMM_ID [1]
        dateComptable: new FormControl(this.formatDate(new Date()), Validators.required), // AMH_DATE_COMPTABLE [1]
        montantDotation: new FormControl(null, [Validators.required, Validators.min(0.01)]), // AMH_MONTANT_DOTATION [1]
        type: new FormControl('Linéaire', Validators.required), // AMH_TYPE [2]
        pccDotation: new FormControl(681100, Validators.required), // AMH_PCC_DOTATION [2] (Compte de Charge)
        pccAmort: new FormControl(291100, Validators.required), // AMH_PCC_AMORT [2] (Compte d'Amortissement)
        ecritureComptaId: new FormControl({ value: null, disabled: true }), // ECR_COMPTA_ID [2] (Généré par le back-end)
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.amortData?.id,
      immobilisationId: this.amortData?.immobilisationId,
      dateComptable: this.formatDate(this.amortData?.dateComptable),
      montantDotation: this.amortData?.montantDotation,
      type: this.amortData?.type,
      pccDotation: this.amortData?.pccDotation,
      pccAmort: this.amortData?.pccAmort,
      ecritureComptaId: this.amortData?.ecritureComptaId,
    });
  }

  formatDate(date: Date | string): string {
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

    // Générer un ID fictif si ce n'est pas une édition
    if (!this.isEditMode) {
      formValue.id = 'AM' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      formValue.ecritureComptaId = 'EC' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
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
      return 'Le montant doit être supérieur à zéro.';
    }
    return '';
  }
}
