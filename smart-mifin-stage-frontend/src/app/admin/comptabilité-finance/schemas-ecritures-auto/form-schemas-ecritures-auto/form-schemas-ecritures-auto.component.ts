import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import {
  SchemaEcritureAuto
} from '@/app/admin/comptabilité-finance/schemas-ecritures-auto/list-schemas-ecritures-auto/list-schemas-ecritures-auto.component'




@Component({
  selector: 'app-form-schemas-ecritures-auto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-schemas-ecritures-auto.component.html',
  styleUrl: './form-schemas-ecritures-auto.component.scss'
})
export class FormSchemasEcrituresAutoComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;

  @Input() isSearch: boolean = false;
  @Input() seaData: SchemaEcritureAuto | any;
  @Input() isEditMode: boolean = false;

  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Données de référence (simulations des FK: P.13 et P.20)
  // Basé sur P.13. TYPES_TRANSACTIONS [3]
  typesTransactions = [
    { id: 101, nom: 'Dépôt sur Compte Épargne', sens: 'CRÉDIT' },
    { id: 102, nom: 'Retrait sur Compte Épargne', sens: 'DÉBIT' },
    { id: 201, nom: 'Remboursement Prêt', sens: 'CRÉDIT' },
    { id: 202, nom: 'Décaissement Prêt', sens: 'DÉBIT' },
    { id: 301, nom: 'Virement Interne', sens: 'CRÉDIT/DÉBIT' },
  ];

  // Basé sur P.20. PLAN_COMPTABLE [1]
  comptesGL = [
    { id: 421000, libelle: 'Comptes Clients Crédits', nature: 'Débit' },
    { id: 511100, libelle: 'Caisse Guichet', nature: 'Débit' },
    { id: 701000, libelle: 'Produits sur Frais de Dossier', nature: 'Crédit' },
    { id: 411000, libelle: 'Comptes Clients Épargne', nature: 'Crédit' },
    { id: 654000, libelle: 'Dotation aux Provisions', nature: 'Débit' }
  ];

  formules = [
    { code: 'MONTANT_BRUT', libelle: 'Montant Brut de la Transaction' },
    { code: 'MONTANT_NET', libelle: 'Montant Net (Brut - Frais)' },
    { code: 'FRAIS_SEULS', libelle: 'Montant des Frais seuls' },
    { code: 'INTERET_SEULS', libelle: 'Montant des Intérêts seuls' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.seaData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche
      this.form = new FormGroup({
        seaId: new FormControl(null),
        trxTypeId: new FormControl(null),
        seaLibelle: new FormControl(null),
        seaPccDebit: new FormControl(null),
        seaPccCredit: new FormControl(null),
      });
    } else {
      // Formulaire d'ajout/modification
      this.form = new FormGroup({
        seaId: new FormControl({ value: null, disabled: true }),
        trxTypeId: new FormControl(null, Validators.required),
        seaLibelle: new FormControl(null, [Validators.required, Validators.minLength(5)]),
        seaPccDebit: new FormControl(null, Validators.required),
        seaPccCredit: new FormControl(null, Validators.required),
        seaFormuleCalcul: new FormControl(this.formules[0].code, Validators.required),
      });
    }
  }

  editForm() {
    this.form.patchValue({
      seaId: this.seaData?.seaId,
      trxTypeId: this.seaData?.trxTypeId,
      seaLibelle: this.seaData?.seaLibelle,
      seaPccDebit: this.seaData?.seaPccDebit,
      seaPccCredit: this.seaData?.seaPccCredit,
      seaFormuleCalcul: this.seaData?.seaFormuleCalcul
    });
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }
    const formValue = this.form.getRawValue();

    // Ajout des libellés pour affichage dans la liste (simulation d'une jointure)
    formValue.trxTypeNom = this.typesTransactions.find(t => t.id === formValue.trxTypeId)?.nom || 'N/A';
    formValue.pccDebitLibelle = this.comptesGL.find(c => c.id === formValue.seaPccDebit)?.libelle || 'N/A';
    formValue.pccCreditLibelle = this.comptesGL.find(c => c.id === formValue.seaPccCredit)?.libelle || 'N/A';

    if (this.isEditMode) {
      // Mise à jour
      this.activeModal.close(formValue);
    } else {
      // Création - générer un ID simulé
      formValue.seaId = Math.floor(100 + Math.random() * 900);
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
    if (field?.hasError('minlength')) {
      return 'Minimum 5 caractères requis';
    }
    return '';
  }
}
