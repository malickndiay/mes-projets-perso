import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ValeurGarantieHistorique } from '../list-historique-valeur-garantie/list-historique-valeur-garantie.component';

@Component({
  selector: 'app-form-historique-valeur-garantie',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-historique-valeur-garantie.component.html',
  styleUrl: './form-historique-valeur-garantie.component.scss'
})
export class FormHistoriqueValeurGarantieComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;

  @Input() isSearch: boolean = false;
  @Input() historiqueData: ValeurGarantieHistorique | any;
  @Input() isEditMode: boolean = false;

  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Données de lookup pour VGH_MOTIF_REEVALUATION [1]
  motifs = [
    { code: 'Loi', libelle: 'Exigé par la loi' },
    { code: 'Degradation', libelle: 'Dégradation du bien' },
    { code: 'Revision', libelle: 'Révision annuelle' },
    { code: 'Liquidation', libelle: 'Liquidation imminente' }
  ];

  // Liste mockée des Garanties (GPT_ID) [1]
  garantiesPret = [
    { id: 'GP001', ref: 'GP001 (Caution Solidaire)' },
    { id: 'GP003', ref: 'GP003 (Nantissement Véhicule)' },
    { id: 'GP004', ref: 'GP004 (Hypothèque Immeuble)' }
  ];

  // Liste mockée des Évaluateurs (Agents/Experts) [2, 3]
  evaluateurs = [
    { id: 401, nom: 'Expert Mandaté 1' },
    { id: 402, nom: 'Agent Risque DUPONT' },
    { id: 403, nom: 'Agent Risque NDIAYE' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.historiqueData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche - tous les champs optionnels
      this.form = new FormGroup({
        id: new FormControl(null),
        garantiePretId: new FormControl(null),
        evaluateurId: new FormControl(null),
        motifReevaluation: new FormControl(null),
      });
    } else {
      // Formulaire d'ajout/modification
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        garantiePretId: new FormControl(null, Validators.required),
        dateEvaluation: new FormControl(this.formatDate(new Date()), Validators.required),
        valeurMarche: new FormControl(0, [Validators.required, Validators.min(1)]), // VGH_VALEUR_MARCHE [1]
        valeurLiquidation: new FormControl(0, [Validators.required, Validators.min(1)]), // VGH_VALEUR_LIQUIDATION [2]
        evaluateurId: new FormControl(null, Validators.required),
        supportDocumentaire: new FormControl(null), // VGH_SUPPORT_DOCUMENTAIRE [2]
        motifReevaluation: new FormControl('Revision', Validators.required)
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.historiqueData?.id,
      garantiePretId: this.historiqueData?.garantiePretId,
      dateEvaluation: this.formatDate(this.historiqueData?.dateEvaluation),
      valeurMarche: this.historiqueData?.valeurMarche,
      valeurLiquidation: this.historiqueData?.valeurLiquidation,
      evaluateurId: this.historiqueData?.evaluateurId,
      supportDocumentaire: this.historiqueData?.supportDocumentaire,
      motifReevaluation: this.historiqueData?.motifReevaluation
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

    // Mapping pour l'affichage dans la liste
    formValue.evaluateurNom = this.evaluateurs.find(e => e.id === formValue.evaluateurId)?.nom;
    formValue.garantiePretRef = this.garantiesPret.find(g => g.id === formValue.garantiePretId)?.ref;

    if (this.isEditMode) {
      this.activeModal.close(formValue);
    } else {
      // Création - générer un ID (VGH_ID)
      formValue.id = 'VH' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      formValue.dateEvaluation = new Date(formValue.dateEvaluation);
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
      return 'La valeur doit être positive';
    }
    return '';
  }
}
