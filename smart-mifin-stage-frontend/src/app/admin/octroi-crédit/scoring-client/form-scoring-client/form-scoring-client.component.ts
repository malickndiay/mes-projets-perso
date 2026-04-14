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
export class ScoringClientModule { }

import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormControl, FormGroup,Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-scoring-client',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DecimalPipe],
  templateUrl: './form-scoring-client.component.html',
  styleUrl: './form-scoring-client.component.scss'
})
export class FormScoringClientComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;
  @Input() isSearch: boolean = false;
  @Input() scoringData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Données de référence
  modelesScoring = [ // SCR_MODELE_UTILISE
    'Score Interne V2.1',
    'Score BIC',
    'Modèle PME Agricole',
  ];

  categoriesRisque = [ // SCR_CATEGORIE_RISQUE [2]
    'A', // Très Faible Risque (PD < 0.10)
    'B', // Faible Risque
    'C', // Risque Moyen
    'D', // Risque Élevé (PD > 0.30)
  ];

  actionsRecommandees = [ // SCR_ACTION_RECOMMANDEE [2]
    'Approbation Automatique',
    'Approbation Manuelle',
    'Rejeter',
    'Demande d\'informations complémentaires',
  ];

  demandesCredit = [ // DCR_ID [3]
    { id: 'DR001', clientNom: 'DIOP Amadou', montant: 1000000 },
    { id: 'DR002', clientNom: 'AgriPro Senegal SARL', montant: 8000000 },
    { id: 'DR003', clientNom: 'BITEGHE', montant: 50000 },
  ];

  ngOnInit() {
    this.initForm();
    if (this.scoringData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        id: new FormControl(null), // SCR_ID
        dcrId: new FormControl(null), // DCR_ID
        modeleUtilise: new FormControl(null),
        noteFinaleMin: new FormControl(null),
        noteFinaleMax: new FormControl(null),
        probabiliteDefautMax: new FormControl(null),
        categorieRisque: new FormControl(null),
        actionRecommandee: new FormControl(null),
        dateCalculMin: new FormControl(null),
      });
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        dcrId: new FormControl(null, Validators.required), // Demande de crédit concernée
        modeleUtilise: new FormControl(null, Validators.required), // SCR_MODELE_UTILISE

        noteFinale: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(1000)]), // SCR_NOTE_FINALE
        probabiliteDefaut: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(1.0)]), // SCR_PROBABILITE_DEFAUT (PD)
        categorieRisque: new FormControl(null, Validators.required), // SCR_CATEGORIE_RISQUE

        raisonsDuScore: new FormControl(null), // SCR_RAISONS_DU_SCORE
        actionRecommandee: new FormControl(null, Validators.required), // SCR_ACTION_RECOMMANDEE
        dateCalcul: new FormControl(this.formatDate(new Date()), Validators.required), // SCR_DATE_CALCUL
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.scoringData?.id,
      dcrId: this.scoringData?.dcrId,
      modeleUtilise: this.scoringData?.modeleUtilise,
      noteFinale: this.scoringData?.noteFinale,
      probabiliteDefaut: this.scoringData?.probabiliteDefaut,
      categorieRisque: this.scoringData?.categorieRisque,
      raisonsDuScore: this.scoringData?.raisonsDuScore,
      actionRecommandee: this.scoringData?.actionRecommandee,
      dateCalcul: this.formatDate(this.scoringData?.dateCalcul),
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

    // Enrichissement des données pour l'affichage dans la liste
    formValue.clientNom = this.demandesCredit.find(d => d.id === formValue.dcrId)?.clientNom;

    if (!this.isEditMode) {
      // Génération ID SCR_ID (ex: S001)
      formValue.id = 'S' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      formValue.dateCalcul = new Date(formValue.dateCalcul);
    }

    this.activeModal.close(formValue);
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
      return `Valeur minimum requise: ${field.getError('min').min}`;
    }
    if (field?.hasError('max')) {
      return `Valeur maximum autorisée: ${field.getError('max').max}`;
    }
    return '';
  }
}
