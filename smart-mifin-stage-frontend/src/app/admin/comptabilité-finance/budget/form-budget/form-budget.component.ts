import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-budget',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-budget.component.html',
  styleUrl: './form-budget.component.scss'
})
export class FormBudgetComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;
  @Input() isSearch: boolean = false;
  @Input() budgetData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Mock data pour les listes de sélection
  exercices = null;
  typesBudget = [
    { code: 'Annuel', libelle: 'Annuel' },
    { code: 'Trimestriel', libelle: 'Trimestriel' },
    { code: 'Mensuel', libelle: 'Mensuel' }
  ];

  // Mock Centres de Coûts (P.24) [2, 4]
  centresCout = [
    { id: 10, nom: 'Agence Siège', type: 'Agence' },
    { id: 20, nom: 'Produit Crédit Agricole', type: 'Produit' },
    { id: 30, nom: 'Agence Thiès', type: 'Agence' },
    { id: 40, nom: 'Département Comptabilité', type: 'Fonction' },
  ];

  // Mock Comptes GL (P.20) [1, 2, 4]
  comptesGL = [
    { id: 621000, libelle: 'Charges de Personnel', classe: 6 },
    { id: 701000, libelle: 'Produits sur Frais', classe: 7 },
    { id: 611000, libelle: 'Achats Fournitures', classe: 6 },
    { id: 705000, libelle: 'Produits sur Pénalités', classe: 7 },
  ];

  ngOnInit() {
    this.initForm();
    if (this.budgetData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Structure de la recherche (strictement comme Agent [5])
      this.form = new FormGroup({
        exeId: new FormControl(null),
        pccId: new FormControl(null),
        ccId: new FormControl(null),
        montantTotalMin: new FormControl(null),
        montantTotalMax: new FormControl(null),
        type: new FormControl(null),
      });
    } else {
      // Structure ajout/modification [1, 2]
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        exeId: new FormControl(this.getCurrentYear(), Validators.required),
        pccId: new FormControl(null, Validators.required),
        ccId: new FormControl(null, Validators.required),
        montantTotal: new FormControl(null, [Validators.required, Validators.min(100)]),
        montantRealise: new FormControl({ value: 0, disabled: true }), // Non modifiable à la création/édition
        type: new FormControl('Annuel', Validators.required),
        dateValidation: new FormControl(this.formatDate(new Date()), Validators.required),
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.budgetData?.id,
      exeId: this.budgetData?.exeId,
      pccId: this.budgetData?.pccId,
      ccId: this.budgetData?.ccId,
      montantTotal: this.budgetData?.montantTotal,
      montantRealise: this.budgetData?.montantRealise,
      type: this.budgetData?.type,
      dateValidation: this.formatDate(this.budgetData?.dateValidation),
    });
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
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
    if (this.isEditMode) {
      this.activeModal.close(formValue);
    } else {
      formValue.id = 'B' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      formValue.dateValidation = new Date(formValue.dateValidation);
      // Pour un nouvel enregistrement, réalisé est 0
      formValue.montantRealise = 0;
      this.activeModal.close(formValue);
    }
  }

  doSearch() {
    this.search.emit(this.form.value);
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
      return 'Le montant doit être positif.';
    }
    return '';
  }
}
