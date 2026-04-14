import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-declaration-taxe',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-declaration-taxe.component.html',
  styleUrl: './form-declaration-taxe.component.scss'
})
export class FormDeclarationTaxeComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;
  @Input() isSearch: boolean = false;
  @Input() dtxData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Mock data basée sur [2, 3]
  taxTypes = [
    { id: 1, nom: 'TVA Mensuelle', periodicite: 'Mois' },
    { id: 2, nom: 'IS (Acompte)', periodicite: 'Année' },
    { id: 3, nom: 'Retenue IR', periodicite: 'Mois' },
    { id: 4, nom: 'Droit de Timbre', periodicite: 'Unique' },
  ];

  statuts = [
    { code: 'Déclarée', libelle: 'Déclarée' },
    { code: 'Payée', libelle: 'Payée' },
    { code: 'En Litige', libelle: 'En Litige' },
    { code: 'En Retard', libelle: 'En Retard' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.dtxData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Structure de la recherche
      this.form = new FormGroup({
        taxTypeId: new FormControl(null),
        statut: new FormControl(null),
        periodeMin: new FormControl(null),
        periodeMax: new FormControl(null),
        montantDuMin: new FormControl(null),
        montantDuMax: new FormControl(null),
      });
    } else {
      // Structure ajout/modification
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }), // DTX_ID
        taxTypeId: new FormControl(null, Validators.required), // TAX_TYPE_ID
        periode: new FormControl(this.formatDate(this.getStartOfMonth(new Date())), Validators.required), // DTX_PERIODE
        dateDepot: new FormControl(null), // DTX_DATE_DEPOT
        montantDu: new FormControl(null, [Validators.required, Validators.min(0)]), // DTX_MONTANT_DU
        montantPaye: new FormControl(0, Validators.min(0)), // DTX_MONTANT_PAYÉ
        statut: new FormControl('Déclarée', Validators.required), // DTX_STATUT
        fichierExport: new FormControl(null), // DTX_FICHIER_EXPORT
        pccComptable: new FormControl(445000, Validators.required), // DTX_PCC_COMPTABLE
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.dtxData?.id,
      taxTypeId: this.dtxData?.taxTypeId,
      periode: this.formatDate(this.dtxData?.periode),
      dateDepot: this.formatDate(this.dtxData?.dateDepot),
      montantDu: this.dtxData?.montantDu,
      montantPaye: this.dtxData?.montantPaye,
      statut: this.dtxData?.statut,
      fichierExport: this.dtxData?.fichierExport,
      pccComptable: this.dtxData?.pccComptable,
    });
  }

  formatDate(date: Date | string): string | null {
    if (!date) return null;
    const d = new Date(date);
    // Assurez-vous que la date est formatée pour les inputs de type 'date' (YYYY-MM-DD)
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getStartOfMonth(date: Date): Date {
    const d = new Date(date);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }
    const formValue = this.form.getRawValue();

    if (!this.isEditMode) {
      formValue.id = 'DX' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    }

    // Mettre à jour le statut si le montant payé couvre le montant dû
    if (formValue.montantPaye >= formValue.montantDu) {
      formValue.statut = 'Payée';
    } else if (formValue.montantPaye > 0) {
      formValue.statut = 'En Litige'; // Payé partiellement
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
    if (this.isSearch) return !!(field && field.invalid && (field.dirty || field.touched));
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    if (field?.hasError('min')) {
      return 'Le montant doit être positif ou nul.';
    }
    return '';
  }
}
