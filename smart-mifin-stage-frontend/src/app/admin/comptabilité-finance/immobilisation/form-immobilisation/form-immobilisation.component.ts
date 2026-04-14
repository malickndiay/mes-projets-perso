import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-immobilisation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-immobilisation.component.html',
  styleUrl: './form-immobilisation.component.scss'
})
export class FormImmobilisationComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;
  @Input() isSearch: boolean = false;
  @Input() immoData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  statutsImmo = [
    { code: 'En service', libelle: 'En service' },
    { code: 'Cédé', libelle: 'Cédé' },
    { code: 'Réformé', libelle: 'Réformé' },
    { code: 'Mis au rebut', libelle: 'Mis au rebut' }
  ];

  agences = [
    'Siège Central Dakar',
    'Agence Thiès',
    'Agence Saint-Louis',
    'Agence Kaolack',
    'Agence Ziguinchor',
    'Agence Matam',
    'Agence Rurale Nord'
  ];

  ngOnInit() {
    this.initForm();
    if (this.immoData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        id: new FormControl(null),
        nom: new FormControl(null),
        statut: new FormControl(null),
        agence: new FormControl(null),
        dateAcquisitionMin: new FormControl(null),
        coutAcquisitionMax: new FormControl(null)
      });
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        nom: new FormControl(null, Validators.required),
        dateAcquisition: new FormControl(this.formatDate(new Date()), Validators.required),
        coutAcquisition: new FormControl(null, [Validators.required, Validators.min(1)]),
        dureeUtilite: new FormControl(5, [Validators.required, Validators.min(1), Validators.max(20)]),
        tauxAmortissement: new FormControl(20.0, [Validators.required, Validators.min(0.1), Validators.max(100)]),
        valeurResiduelle: new FormControl(0, [Validators.min(0)]),
        amortissementCumule: new FormControl({ value: 0, disabled: true }),
        statut: new FormControl('En service', Validators.required),
        agence: new FormControl(null, Validators.required),
        dateCession: new FormControl(null),
        prixVente: new FormControl(null)
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.immoData?.id,
      nom: this.immoData?.nom,
      dateAcquisition: this.formatDate(this.immoData?.dateAcquisition),
      coutAcquisition: this.immoData?.coutAcquisition,
      dureeUtilite: this.immoData?.dureeUtilite,
      tauxAmortissement: this.immoData?.tauxAmortissement,
      valeurResiduelle: this.immoData?.valeurResiduelle || 0,
      amortissementCumule: this.immoData?.amortissementCumule || 0,
      statut: this.immoData?.statut,
      agence: this.immoData?.agence,
      dateCession: this.formatDate(this.immoData?.dateCession),
      prixVente: this.immoData?.prixVente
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
      this.activeModal.close(formValue);
    } else {
      formValue.id = 'IM' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      formValue.dateAcquisition = new Date(formValue.dateAcquisition);
      formValue.amortissementCumule = 0;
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
    if (field?.hasError('min') || field?.hasError('max')) {
      if (fieldName === 'coutAcquisition') return 'Le coût doit être positif.';
      if (fieldName === 'dureeUtilite') return 'Doit être compris entre 1 et 20 ans.';
      if (fieldName === 'tauxAmortissement') return 'Le taux doit être entre 0.1% et 100%.';
    }
    return '';
  }
}
