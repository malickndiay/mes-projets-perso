import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import {
  PlanComptable
} from '@/app/admin/comptabilité-finance/plan-comptable/list-plan-comptable/list-plan-comptable.component'


@Component({
  selector: 'app-form-plan-comptable',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-plan-comptable.component.html',
  styleUrl: './form-plan-comptable.component.scss'
})
export class FormPlanComptableComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;

  @Input() isSearch: boolean = false;
  @Input() pccData: PlanComptable | any;
  @Input() isEditMode: boolean = false;

  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  pccCategories: { code: string; libelle: string }[] = [
    { code: 'Bilan (Actif)', libelle: 'Bilan (Actif)' },
    { code: 'Bilan (Passif)', libelle: 'Bilan (Passif)' },
    { code: 'Résultat (Charges)', libelle: 'Résultat (Charges)' },
    { code: 'Résultat (Produits)', libelle: 'Résultat (Produits)' }
  ];

  pccNatures: { code: string; libelle: string }[] = [
    { code: 'Débit', libelle: 'Débit' },
    { code: 'Crédit', libelle: 'Crédit' }
  ];

  // Classes comptables typiques (1 à 8, basées sur P.C. applicable)
  pccClasses: number[] = [2-9];

  ngOnInit() {
    this.initForm();
    if (this.pccData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche - tous les champs optionnels
      this.form = new FormGroup({
        pccId: new FormControl(null),
        pccLibelle: new FormControl(null),
        pccClasse: new FormControl(null),
        pccCategorie: new FormControl(null),
        pccNature: new FormControl(null),
        // Utilisation d'une chaîne pour la recherche de booléen
        pccAgenceRestriction: new FormControl(null)
      });
    } else {
      // Formulaire d'ajout/modification
      this.form = new FormGroup({
        pccId: new FormControl({ value: null, disabled: true }),
        pccLibelle: new FormControl(null, [Validators.required, Validators.minLength(3)]),
        pccClasse: new FormControl(4, Validators.required),
        pccCategorie: new FormControl('Bilan (Actif)', Validators.required),
        pccNature: new FormControl('Débit', Validators.required),
        pccDateCreation: new FormControl(this.formatDate(new Date()), Validators.required),
        pccAgenceRestriction: new FormControl(false, Validators.required)
      });
    }
  }

  editForm() {
    this.form.patchValue({
      pccId: this.pccData?.pccId,
      pccLibelle: this.pccData?.pccLibelle,
      pccClasse: this.pccData?.pccClasse,
      pccCategorie: this.pccData?.pccCategorie,
      pccNature: this.pccData?.pccNature,
      pccDateCreation: this.formatDate(this.pccData?.pccDateCreation),
      pccAgenceRestriction: this.pccData?.pccAgenceRestriction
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
    if (this.isEditMode) {
      // Mise à jour
      this.activeModal.close(formValue);
    } else {
      // Création - générer un ID simulé
      formValue.pccId = Math.floor(100000 + Math.random() * 900000);
      formValue.pccDateCreation = new Date(formValue.pccDateCreation);
      this.activeModal.close(formValue);
    }
  }

  doSearch() {
    // Émettre les filtres pour que le composant parent (List) les gère sans passer par un service partagé.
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
      return 'Minimum 3 caractères requis';
    }
    return '';
  }
}
