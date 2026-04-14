import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

export interface ComiteCreditDecision {
  ccdId: string;
  dcrId: string;
  nomDemandeCredit?: string;
  nivId: number;
  nomNiveau?: string;
  typeDecision: 'Validation' | 'Rejet' | 'Escalade' | 'Demande d\'information complémentaire';
  dateDecision: Date;
  utilisateurId: number;
  nomUtilisateur?: string;
  montantAutorise: number;
  motifDecision?: string;
  verificationConflit: boolean;
  pieceJustificative?: string;
}

@Component({
  selector: 'app-form-comite-credit-decision',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-comite-credit-decision.component.html',
  styleUrl: './form-comite-credit-decision.component.scss',
})
export class FormComiteCreditDecisionComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;

  @Input() isSearch: boolean = false;
  @Input() decisionData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  typesDecision: { code: ComiteCreditDecision['typeDecision']; libelle: string }[] = [
    { code: 'Validation', libelle: 'Validation' },
    { code: 'Rejet', libelle: 'Rejet' },
    { code: 'Escalade', libelle: 'Escalade' },
    { code: 'Demande d\'information complémentaire', libelle: 'Demande d\'Info' },
  ];

  niveauxApprobation = [
    { id: 1, nom: 'Agent de Crédit' },
    { id: 2, nom: 'Chef d\'Agence' },
    { id: 3, nom: 'Comité Central' },
    { id: 4, nom: 'Direction Générale' },
  ];

  utilisateurs = [
    { id: 201, nom: 'Agent Ndiaye' },
    { id: 305, nom: 'Chef Diouf' },
    { id: 205, nom: 'Agent Traoré' },
    { id: 401, nom: 'Directeur SOW' },
  ];

  // Liste de demandes de crédit fictives pour les FK
  demandesCredit = [
    { id: 'DR001', nom: 'Crédit Agricole Saisonnier (CLI001)' },
    { id: 'DR002', nom: 'Crédit Équipement (CLI005)' },
    { id: 'DR003', nom: 'Crédit Éducation (CLI003)' },
  ];

  ngOnInit() {
    this.initForm();
    if (this.decisionData && (this.isEditMode || this.isSearch)) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche - tous les champs optionnels
      this.form = new FormGroup({
        ccdId: new FormControl(null),
        dcrId: new FormControl(null),
        nivId: new FormControl(null),
        typeDecision: new FormControl(null),
        utilisateurId: new FormControl(null),
        montantAutorise: new FormControl(null),
        verificationConflit: new FormControl(null),
      });
    } else {
      // Formulaire d'ajout/modification
      this.form = new FormGroup({
        ccdId: new FormControl({ value: null, disabled: true }),
        dcrId: new FormControl(null, Validators.required),
        nivId: new FormControl(null, Validators.required),
        typeDecision: new FormControl('Validation', Validators.required),
        dateDecision: new FormControl(this.formatDate(new Date()), Validators.required),
        utilisateurId: new FormControl(null, Validators.required),
        montantAutorise: new FormControl(0, [Validators.required, Validators.min(0)]),
        motifDecision: new FormControl(null),
        verificationConflit: new FormControl(false, Validators.required),
        pieceJustificative: new FormControl(null),
      });

      // Règle: Montant autorisé requis pour Validation/Escalade
      this.form.get('typeDecision')?.valueChanges.subscribe(type => {
        const montantControl = this.form.get('montantAutorise');
        if (type === 'Validation' || type === 'Escalade') {
          montantControl?.setValidators([Validators.required, Validators.min(1)]);
        } else {
          montantControl?.setValidators([Validators.min(0)]);
          montantControl?.setValue(0);
        }
        montantControl?.updateValueAndValidity();
      });
      // Règle: Motif de décision requis pour Rejet
      this.form.get('typeDecision')?.valueChanges.subscribe(type => {
        const motifControl = this.form.get('motifDecision');
        if (type === 'Rejet') {
          motifControl?.setValidators([Validators.required, Validators.minLength(10)]);
        } else {
          motifControl?.clearValidators();
        }
        motifControl?.updateValueAndValidity();
      });
    }
  }

  editForm() {
    this.form.patchValue({
      ccdId: this.decisionData?.ccdId,
      dcrId: this.decisionData?.dcrId,
      nivId: this.decisionData?.nivId,
      typeDecision: this.decisionData?.typeDecision,
      dateDecision: this.formatDate(this.decisionData?.dateDecision),
      utilisateurId: this.decisionData?.utilisateurId,
      montantAutorise: this.decisionData?.montantAutorise || 0,
      motifDecision: this.decisionData?.motifDecision,
      verificationConflit: this.decisionData?.verificationConflit,
      pieceJustificative: this.decisionData?.pieceJustificative,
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

    // Ajouter les libellés pour l'affichage dans la liste
    formValue.nomNiveau = this.niveauxApprobation.find(n => n.id === formValue.nivId)?.nom;
    formValue.nomUtilisateur = this.utilisateurs.find(u => u.id === formValue.utilisateurId)?.nom;
    formValue.nomDemandeCredit = this.demandesCredit.find(d => d.id === formValue.dcrId)?.nom;


    if (this.isEditMode) {
      this.activeModal.close(formValue);
    } else {
      // Création - générer un ID
      formValue.ccdId = 'CC' + String(Math.floor(Math.random() * 10000)).padStart(4, '0');
      formValue.dateDecision = new Date(formValue.dateDecision);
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
      if (fieldName === 'montantAutorise') return 'Le montant autorisé doit être supérieur à zéro';
      return 'Valeur minimale non atteinte';
    }
    if (field?.hasError('minlength')) {
      if (fieldName === 'motifDecision') return 'Le motif doit être détaillé (minimum 10 caractères)';
    }
    return '';
  }
}
