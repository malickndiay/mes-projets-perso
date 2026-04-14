import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

/**
 * Entité 3.05. AVIS_CONFORMITE_RISQUE [1-3]
 */
export interface AvisConformiteRisque {
  acrId: string; // ACR_ID [1]
  dcrId: string; // DCR_ID [1]
  nomDemandeCredit?: string;
  acrDateControle: Date; // ACR_DATE_CONTROLE [1]
  acrControleType: 'Plafond Prudentiel' | 'TEG/Usure' | 'Assurance obligatoire' | 'Division du risque'; // ACR_CONTROLE_TYPE [2]
  acrResultatConforme: boolean; // ACR_RESULTAT_CONFORME [2]
  acrDetailViolation?: string; // ACR_DETAIL_VIOLATION [2]
  acrPlafondReglementaireVerifie?: number | null; // ACR_PLAFOND_REGLEMENTAIRE_VERIFIE [2]
  acrCalculTeg?: number; // ACR_CALCUL_TEG [3]
  acrSeuilUsureApplicable?: number | null; // ACR_SEUIL_USURE_APPLICABLE [3]
  acrAvisFinal: 'Favorable' | 'Réserves' | 'Défavorable'; // ACR_AVIS_FINAL [3]
}

@Component({
  selector: 'app-form-avis-conformite-risque',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-avis-conformite-risque.component.html',
  styleUrl: './form-avis-conformite-risque.component.scss',
})
export class FormAvisConformiteRisqueComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;

  @Input() isSearch: boolean = false;
  @Input() avisData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  typesControle: AvisConformiteRisque['acrControleType'][] = [
    'TEG/Usure',
    'Plafond Prudentiel',
    'Assurance obligatoire',
    'Division du risque',
  ];

  avisFinalOptions: AvisConformiteRisque['acrAvisFinal'][] = [
    'Favorable',
    'Réserves',
    'Défavorable',
  ];

  // Liste de demandes de crédit fictives pour les FK (DCR_ID) [4]
  demandesCredit = [
    { id: 'DR001', nom: 'Crédit Agricole Saisonnier (CLI001)' }, // Jeu de données [5]
    { id: 'DR002', nom: 'Crédit Équipement (CLI005)' }, // Jeu de données [5]
    { id: 'DR003', nom: 'Crédit Éducation (CLI003)' }, // Jeu de données [5]
  ];

  ngOnInit() {
    this.initForm();
    if (this.avisData && (this.isEditMode || this.isSearch)) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche - champs optionnels
      this.form = new FormGroup({
        acrId: new FormControl(null),
        dcrId: new FormControl(null),
        acrControleType: new FormControl(null),
        acrResultatConforme: new FormControl(null),
        acrAvisFinal: new FormControl(null),
      });
    } else {
      // Formulaire d'ajout/modification
      this.form = new FormGroup({
        acrId: new FormControl({ value: null, disabled: true }),
        dcrId: new FormControl(null, Validators.required),
        acrDateControle: new FormControl(this.formatDate(new Date()), Validators.required),
        acrControleType: new FormControl('TEG/Usure', Validators.required),
        acrResultatConforme: new FormControl(true, Validators.required),
        acrDetailViolation: new FormControl(null),
        acrPlafondReglementaireVerifie: new FormControl(null),
        acrCalculTeg: new FormControl(null, [Validators.min(0)]),
        acrSeuilUsureApplicable: new FormControl(null, [Validators.min(0)]),
        acrAvisFinal: new FormControl('Favorable', Validators.required),
      });

      // Logique Conditionnelle: Motif de violation requis si non-conforme [2]
      this.form.get('acrResultatConforme')?.valueChanges.subscribe(isConforme => {
        const detailControl = this.form.get('acrDetailViolation');
        if (isConforme === false) {
          detailControl?.setValidators([Validators.required, Validators.minLength(10)]);
          this.form.get('acrAvisFinal')?.setValue('Défavorable');
        } else {
          detailControl?.clearValidators();
          this.form.get('acrAvisFinal')?.setValue('Favorable');
        }
        detailControl?.updateValueAndValidity();
      });

      // Logique Conditionnelle: Champs spécifiques pour TEG/Usure [2, 3]
      this.form.get('acrControleType')?.valueChanges.subscribe(type => {
        const tegControl = this.form.get('acrCalculTeg');
        const seuilControl = this.form.get('acrSeuilUsureApplicable');

        if (type === 'TEG/Usure') {
          tegControl?.setValidators([Validators.required, Validators.min(0)]);
          seuilControl?.setValidators([Validators.required, Validators.min(0)]);
        } else {
          tegControl?.clearValidators();
          seuilControl?.clearValidators();
        }
        tegControl?.updateValueAndValidity();
        seuilControl?.updateValueAndValidity();
      });
    }
  }

  editForm() {
    this.form.patchValue({
      acrId: this.avisData?.acrId,
      dcrId: this.avisData?.dcrId,
      acrDateControle: this.formatDate(this.avisData?.acrDateControle),
      acrControleType: this.avisData?.acrControleType,
      acrResultatConforme: this.avisData?.acrResultatConforme,
      acrDetailViolation: this.avisData?.acrDetailViolation,
      acrPlafondReglementaireVerifie: this.avisData?.acrPlafondReglementaireVerifie,
      acrCalculTeg: this.avisData?.acrCalculTeg,
      acrSeuilUsureApplicable: this.avisData?.acrSeuilUsureApplicable,
      acrAvisFinal: this.avisData?.acrAvisFinal,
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

    // Ajouter le nom de la demande pour l'affichage dans la liste
    formValue.nomDemandeCredit = this.demandesCredit.find(d => d.id === formValue.dcrId)?.nom;

    if (this.isEditMode) {
      this.activeModal.close(formValue);
    } else {
      // Création - générer un ID (ACR_ID) [1]
      formValue.acrId = 'RC' + String(Math.floor(Math.random() * 10000)).padStart(4, '0');
      formValue.acrDateControle = new Date(formValue.acrDateControle);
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
      if (fieldName === 'acrCalculTeg' || fieldName === 'acrSeuilUsureApplicable')
        return 'Le taux doit être positif ou nul';
    }
    if (field?.hasError('minlength')) {
      if (fieldName === 'acrDetailViolation') return 'Le détail doit être descriptif (minimum 10 caractères)';
    }
    return '';
  }
}
