import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgbModule,
  ],
  declarations: [],
})
export class EvaluationFinanciereModule { }

import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import {  DecimalPipe } from '@angular/common';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// L'interface EvaluationFinanciere n'est pas importée.

@Component({
  selector: 'app-form-evaluation-financiere',
  standalone: true,
  imports: [CommonModule, DecimalPipe, ReactiveFormsModule],
  templateUrl: './form-evaluation-financiere.component.html',
  styleUrl: './form-evaluation-financiere.component.scss',
})
export class FormEvaluationFinanciereComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() evaluationData: any // Utilisation de 'any'
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  // Données de référence
  methodesCalcul = [
    // Basé sur P.12 METHODES_CALCUL_CAPACITE [2, 3]
    { id: 1, nom: 'Analyse 5C' },
    { id: 2, nom: 'Cash-flow projeté' },
    { id: 3, nom: "Ratios d'endettement" },
  ]

  scoresQualite = [
    // Basé sur EFL_SCORE_QUALITE_PROJET [4]
    'A - Excellent',
    'B - Très Bon',
    'C - Satisfaisant',
    'D - À Risque',
    'E - Inacceptable',
  ]

  demandesCredit = [
    // Basé sur 3.01. DEMANDE_CREDIT Jeu de Données [1]
    { id: 'DR001', clientNom: 'DIOP Amadou', montant: 1000000 },
    { id: 'DR002', clientNom: 'AgriPro Senegal SARL', montant: 8000000 },
    { id: 'DR003', clientNom: 'BITEGHE', montant: 50000 },
  ]

  ngOnInit() {
    this.initForm()
    if (this.evaluationData && this.isEditMode) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        id: new FormControl(null), // EFL_ID
        dcrId: new FormControl(null), // DCR_ID
        mtcId: new FormControl(null), // MTC_ID
        conformiteBic: new FormControl(null), // EFL_CONFORMITE_BIC
        revenuMin: new FormControl(null),
        capaciteMin: new FormControl(null),
        dateEvaluationMin: new FormControl(null), // EFL_DATE_EVALUATION
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        dcrId: new FormControl(null, Validators.required), // Demande de crédit concernée
        mtcId: new FormControl(1, Validators.required), // Méthode de calcul

        // Données financières [5]
        revenuMensuelEstime: new FormControl(null, [
          Validators.required,
          Validators.min(0),
        ]), // EFL_REVENU_MENSUEL_ESTIME
        depensesMensuellesEstimees: new FormControl(null, [
          Validators.required,
          Validators.min(0),
        ]), // EFL_DEPENSES_MENSUELLES_ESTIMEES
        capaciteRemboursementCalculee: new FormControl({
          value: 0,
          disabled: true,
        }), // EFL_CAPACITE_REMBOURSEMENT_CALCULEE (calculé)

        // Ratios (souvent calculés ou prédéfinis) [4]
        ratioDetteRevenu: new FormControl(null, [
          Validators.required,
          Validators.min(0),
          Validators.max(1.0),
        ]), // EFL_RATIO_DETTE_REVENU (en pourcentage décimal)
        ratioCouvertureAnnuites: new FormControl(null, [Validators.min(0)]), // EFL_RATIO_COUVERTURE_ANNUITES

        fluxTresorerieProjete: new FormControl(null), // EFL_FLUX_TRESORERIE_PROJETE
        scoreQualiteProjet: new FormControl(
          this.scoresQualite[6],
          Validators.required
        ), // EFL_SCORE_QUALITE_PROJET

        // Conformité BIC [4]
        conformiteBic: new FormControl(true, Validators.required), // EFL_CONFORMITE_BIC
        detailBic: new FormControl(null), // EFL_DETAIL_BIC

        dateEvaluation: new FormControl(
          this.formatDate(new Date()),
          Validators.required
        ), // EFL_DATE_EVALUATION
      })

      // Calcul dynamique de la capacité de remboursement
      this.form
        .get('revenuMensuelEstime')
        ?.valueChanges.subscribe(() => this.calculateCapacity())
      this.form
        .get('depensesMensuellesEstimees')
        ?.valueChanges.subscribe(() => this.calculateCapacity())

      // Logique conditionnelle pour le détail BIC
      this.form.get('conformiteBic')?.valueChanges.subscribe((isConforme) => {
        const detailControl = this.form.get('detailBic')
        if (isConforme === false) {
          detailControl?.setValidators([Validators.required])
        } else {
          detailControl?.clearValidators()
        }
        detailControl?.updateValueAndValidity()
      })
    }
  }

  calculateCapacity() {
    const revenu = this.form.get('revenuMensuelEstime')?.value || 0
    const depenses = this.form.get('depensesMensuellesEstimees')?.value || 0
    const capacite = revenu - depenses
    this.form.get('capaciteRemboursementCalculee')?.setValue(capacite)
  }

  editForm() {
    this.form.patchValue({
      id: this.evaluationData?.id,
      dcrId: this.evaluationData?.dcrId,
      mtcId: this.evaluationData?.mtcId,
      revenuMensuelEstime: this.evaluationData?.revenuMensuelEstime,
      depensesMensuellesEstimees:
        this.evaluationData?.depensesMensuellesEstimees,
      ratioDetteRevenu: this.evaluationData?.ratioDetteRevenu,
      ratioCouvertureAnnuites: this.evaluationData?.ratioCouvertureAnnuites,
      fluxTresorerieProjete: this.evaluationData?.fluxTresorerieProjete,
      scoreQualiteProjet: this.evaluationData?.scoreQualiteProjet,
      conformiteBic: this.evaluationData?.conformiteBic,
      detailBic: this.evaluationData?.detailBic,
      dateEvaluation: this.formatDate(this.evaluationData?.dateEvaluation),
    })
    this.calculateCapacity() // Recalculer après patchValue
  }

  formatDate(date: Date | string): string {
    if (!date) return ''
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach((key) => {
        this.form.get(key)?.markAsTouched()
      })
      return
    }
    const formValue = this.form.getRawValue()

    // Enrichissement des données pour l'affichage dans la liste
    formValue.methodeNom = this.methodesCalcul.find(
      (m) => m.id === formValue.mtcId
    )?.nom
    formValue.clientNom = this.demandesCredit.find(
      (d) => d.id === formValue.dcrId
    )?.clientNom

    // Ajout de la capacité calculée (valeur normalement désactivée dans le form)
    formValue.capaciteRemboursementCalculee = this.form.get(
      'capaciteRemboursementCalculee'
    )?.value

    if (!this.isEditMode) {
      // Génération ID EFL_ID (ex: EV001)
      formValue.id =
        'EV' + String(Math.floor(Math.random() * 1000)).padStart(3, '0')
      formValue.dateEvaluation = new Date(formValue.dateEvaluation)
    }

    this.activeModal.close(formValue)
  }

  doSearch() {
    this.search.emit(this.form.value)
  }

  close() {
    this.activeModal.dismiss('cancel')
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName)
    if (field?.hasError('required')) {
      return 'Ce champ est requis'
    }
    if (field?.hasError('min')) {
      return `Valeur minimum requise: ${field.getError('min').min}`
    }
    if (field?.hasError('max')) {
      return `Valeur maximum autorisée: ${field.getError('max').max}`
    }
    return ''
  }
}
