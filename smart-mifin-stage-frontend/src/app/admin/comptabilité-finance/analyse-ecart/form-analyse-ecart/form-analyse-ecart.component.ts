import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, NgForOf, NgIf } from '@angular/common'
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-analyse-ecart',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, NgForOf, ReactiveFormsModule, NgIf, NgIf],
  templateUrl: './form-analyse-ecart.component.html',
  styleUrl: './form-analyse-ecart.component.scss'
})
export class FormAnalyseEcartComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;
  @Input() isSearch: boolean = false;
  @Input() aecData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Mock Budgets (FK vers C.6.04. BUDGET_ANNUEL)
  budgets = [
    { id: 'B001', pccId: 621000, nom: 'Charges de Personnel 2024' },
    { id: 'B002', pccId: 701000, nom: 'Produits sur Frais 2024' },
    { id: 'B003', pccId: 611000, nom: 'Achats Fournitures 2024' },
  ];

  seuilOptions = [
    { code: true, libelle: 'Oui (Seuil Dépassé)' },
    { code: false, libelle: 'Non (Dans la Tolérance)' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.aecData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        budId: new FormControl(null),
        dateAnalyseMin: new FormControl(null),
        dateAnalyseMax: new FormControl(null),
        pccId: new FormControl(null),
        seuilDepasse: new FormControl(null),
      });
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }), // AEC_ID
        budId: new FormControl(null, Validators.required), // BUD_ID
        dateAnalyse: new FormControl(this.formatDate(new Date()), Validators.required), // AEC_DATE_ANALYSE
        ecartCalcule: new FormControl({ value: null, disabled: true }), // AEC_ECART_CALCULE (Calculé par le système)
        seuilDepasse: new FormControl({ value: false, disabled: true }), // AEC_SEUIL_DEPASSE (Calculé par le système)
        justification: new FormControl(null, Validators.required), // AEC_JUSTIFICATION
        actionCorrectrice: new FormControl(null), // AEC_ACTION_CORRECTRICE
      });

      if (this.isEditMode) {
        // En mode édition, les champs calculés sont débloqués pour le patchValue
        this.form.get('ecartCalcule')?.enable();
        this.form.get('seuilDepasse')?.enable();
      }
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.aecData?.id,
      budId: this.aecData?.budId,
      dateAnalyse: this.formatDate(this.aecData?.dateAnalyse),
      ecartCalcule: this.aecData?.ecartCalcule,
      seuilDepasse: this.aecData?.seuilDepasse,
      justification: this.aecData?.justification,
      actionCorrectrice: this.aecData?.actionCorrectrice,
    });
    // On re-désactive après le patchValue pour que l'utilisateur ne puisse modifier que la justification et l'action
    this.form.get('ecartCalcule')?.disable();
    this.form.get('seuilDepasse')?.disable();
    this.form.get('budId')?.disable();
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
    // Utiliser getRawValue pour récupérer les champs désactivés (ecartCalcule) si c'est une édition
    const formValue = this.form.getRawValue();

    if (!this.isEditMode) {
      // Simulation: En réalité, l'écart est déterminé par un calcul système
      formValue.id = 'AE' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      formValue.ecartCalcule = 0; // Doit être fourni si création manuelle d'une analyse pour un écart connu.
      formValue.seuilDepasse = false;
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
    // Vérification ajustée pour les champs désactivés qui ne sont pas en mode recherche
    if (this.isSearch) {
      return !!(field && field.invalid && (field.dirty || field.touched));
    }
    return !!(field && field.enabled && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    return '';
  }
}
