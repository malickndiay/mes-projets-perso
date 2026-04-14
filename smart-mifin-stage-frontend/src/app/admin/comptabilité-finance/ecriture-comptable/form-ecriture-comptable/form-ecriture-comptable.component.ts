import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import {
  EcritureComptable
} from '@/app/admin/comptabilité-finance/ecriture-comptable/list-ecriture-comptable/list-ecriture-comptable.component'


/** Validateur pour s'assurer qu'un seul montant (Débit OU Crédit) est positif. */
function montantValidator(control: AbstractControl): ValidationErrors | null {
  const debit = control.get('ecrMontantDebit')?.value || 0;
  const credit = control.get('ecrMontantCredit')?.value || 0;

  if ((debit > 0 && credit > 0) || (debit === 0 && credit === 0)) {
    return { 'invalidMontant': true };
  }
  if (debit < 0 || credit < 0) {
    return { 'negativeMontant': true };
  }
  return null;
}

@Component({
  selector: 'app-form-ecriture-comptable',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-ecriture-comptable.component.html',
  styleUrl: './form-ecriture-comptable.component.scss'
})
export class FormEcritureComptableComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;

  @Input() isSearch: boolean = false;
  @Input() ecrData: EcritureComptable | any;
  @Input() isEditMode: boolean = false;

  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Simulations des FKs: P.21 Journaux, P.20 Plan Comptable, C.4.01 Transactions
  journaux = [
    { id: 1, nom: 'Caisse' },
    { id: 2, nom: 'Banque' },
    { id: 3, nom: 'Achats' },
    { id: 4, nom: 'Ventes' },
    { id: 5, nom: 'OD (Opérations Diverses)' } // [4]
  ];

  comptesGL = [
    { id: 511100, libelle: 'Caisse Guichet' }, // [4]
    { id: 411000, libelle: 'Comptes Clients Épargne' }, // [4]
    { id: 654000, libelle: 'Dotation Provisions' }, // [5]
    { id: 499100, libelle: 'Provisions pour Créances' } // [5]
  ];

  // Agences (pour ECR_AGENCE_ID) [3]
  agences = [
    { id: 1, nom: 'Siège Central Dakar' }, // [6]
    { id: 2, nom: 'Agence Thiès Sud' } // [6]
  ];

  statuts = ['Validée', 'Annulée', 'En Attente de Validation']; // [3]

  ngOnInit() {
    this.initForm();
    if (this.ecrData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche
      this.form = new FormGroup({
        ecrId: new FormControl(null),
        jrnId: new FormControl(null),
        ecrPccId: new FormControl(null),
        ecrLibelle: new FormControl(null),
        ecrStatut: new FormControl(null)
      });
    } else {
      // Formulaire d'ajout/modification (validation de l'écriture simple)
      this.form = new FormGroup({
        ecrId: new FormControl({ value: null, disabled: true }),
        trxId: new FormControl(null),
        docId: new FormControl(null),
        jrnId: new FormControl(5, Validators.required), // Par défaut : OD [4]
        ecrDate: new FormControl(this.formatDate(new Date()), Validators.required),
        ecrPccId: new FormControl(null, Validators.required),
        ecrLibelle: new FormControl(null, [Validators.required, Validators.minLength(5)]),
        ecrMontantDebit: new FormControl(0),
        ecrMontantCredit: new FormControl(0),
        ecrReferencePiece: new FormControl(null),
        ecrStatut: new FormControl('En Attente de Validation', Validators.required),
        ecrUtilisateurSaisie: new FormControl(101, Validators.required),
        ecrAgenceId: new FormControl(1, Validators.required),
        ecrAnalytiqueId: new FormControl(null),
        ecrPeriodeVerrouillee: new FormControl(false),
        ecrDateLettre: new FormControl(null),
        ecrCodeLettre: new FormControl(null),
      }, { validators: montantValidator });
    }
  }

  editForm() {
    this.form.patchValue({
      ecrId: this.ecrData?.ecrId,
      trxId: this.ecrData?.trxId,
      docId: this.ecrData?.docId,
      jrnId: this.ecrData?.jrnId,
      ecrDate: this.formatDate(this.ecrData?.ecrDate),
      ecrPccId: this.ecrData?.ecrPccId,
      ecrLibelle: this.ecrData?.ecrLibelle,
      ecrMontantDebit: this.ecrData?.ecrMontantDebit,
      ecrMontantCredit: this.ecrData?.ecrMontantCredit,
      ecrReferencePiece: this.ecrData?.ecrReferencePiece,
      ecrStatut: this.ecrData?.ecrStatut,
      ecrUtilisateurSaisie: this.ecrData?.ecrUtilisateurSaisie,
      ecrAgenceId: this.ecrData?.ecrAgenceId,
      ecrAnalytiqueId: this.ecrData?.ecrAnalytiqueId,
      ecrPeriodeVerrouillee: this.ecrData?.ecrPeriodeVerrouillee,
      ecrDateLettre: this.formatDate(this.ecrData?.ecrDateLettre),
      ecrCodeLettre: this.ecrData?.ecrCodeLettre,
    });
  }

  formatDate(date: Date | string | null): string | null {
    if (!date) return null;
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  save() {
    // Le validateur au niveau du FormGroup gère la contrainte Débit/Crédit
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      this.form.markAllAsTouched();
      return;
    }
    const formValue = this.form.getRawValue();

    // Ajout des libellés pour affichage
    formValue.jrnNom = this.journaux.find(j => j.id === formValue.jrnId)?.nom || 'N/A';
    formValue.pccLibelle = this.comptesGL.find(c => c.id === formValue.ecrPccId)?.libelle || 'N/A';
    formValue.ecrDate = new Date(formValue.ecrDate); // Conversion pour la liste

    if (this.isEditMode) {
      this.activeModal.close(formValue);
    } else {
      // Création - générer un ID simulé
      formValue.ecrId = 'EC' + String(Math.floor(Math.random() * 10000)).padStart(4, '0');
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
    // Vérifie les erreurs de champ individuel OU l'erreur globale du FormGroup (montant)
    const formError = this.form.errors && this.form.errors['invalidMontant'];

    if (fieldName === 'ecrMontantDebit' || fieldName === 'ecrMontantCredit') {
      return !!((field && field.invalid && (field.dirty || field.touched)) || (formError && (this.form.get('ecrMontantDebit')?.touched || this.form.get('ecrMontantCredit')?.touched)));
    }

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
    // Gestion de l'erreur du validateur Montant
    if (this.form.errors && this.form.errors['invalidMontant']) {
      return 'Saisir un montant au Débit OU au Crédit, mais pas les deux, et non nul.';
    }
    if (this.form.errors && this.form.errors['negativeMontant']) {
      return 'Le montant ne peut être négatif.';
    }
    return '';
  }
}
