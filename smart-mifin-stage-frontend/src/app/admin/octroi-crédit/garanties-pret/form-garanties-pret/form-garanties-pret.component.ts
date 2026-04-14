
import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import {
  GarantiePret
} from '@/app/admin/octroi-crédit/garanties-pret/list-garanties-pret/list-garanties-pret.component'
 // Import de l'interface

@Component({
  selector: 'app-form-garantie-pret',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-garanties-pret.component.html',
  styleUrl: './form-garanties-pret.component.scss'
})
export class FormGarantiePretComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;

  @Input() isSearch: boolean = false;
  @Input() garantiePretData: GarantiePret | any;
  @Input() isEditMode: boolean = false;

  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Données de lookup (simulées basées sur les FK P.9 [69] et C.3.01 [70])
  typesGarantie = [
    { id: 1, nom: 'Caution Solidaire' },
    { id: 2, nom: 'Nantissement Véhicule' },
    { id: 3, nom: 'Dépôt de Garantie (Cash)' },
    { id: 4, nom: 'Hypothèque (Immeuble)' }
  ];

  statutsGarantie = [
    { code: 'Actif', libelle: 'Actif' },
    { code: 'Libérée', libelle: 'Libérée' },
    { code: 'Réalisée', libelle: 'Réalisée' },
    { code: 'En cours de réalisation', libelle: 'En cours de réalisation' },
    { code: 'Refusée', libelle: 'Refusée' }
  ];

  // Liste mockée de références de Demandes de Crédit (DCR_ID) et de Clients (CLI_ID)
  demandesCredit = [
    { id: 'DR001', ref: 'CRD-2024-001' },
    { id: 'DR002', ref: 'CRD-2024-002' },
    { id: 'DR003', ref: 'CRD-2024-003' }
  ];

  titulairesClient = [
    { id: 'CLI001', nom: 'DIOP Amadou' },
    { id: 'CLI006', nom: 'SALL Fatou' },
    { id: 'CLI005', nom: 'AgriPro Senegal SARL' }
  ];


  ngOnInit() {
    this.initForm();
    if (this.garantiePretData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche - tous les champs optionnels
      this.form = new FormGroup({
        id: new FormControl(null),
        demandeCreditId: new FormControl(null),
        typeGarantieId: new FormControl(null),
        statut: new FormControl(null),
        titulaireClientNom: new FormControl(null),
        documentLegalRef: new FormControl(null)
      });
    } else {
      // Formulaire d'ajout/modification
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        demandeCreditId: new FormControl(null, Validators.required),
        typeGarantieId: new FormControl(null, Validators.required),
        descriptionBien: new FormControl(null, Validators.required),
        titulaireClientId: new FormControl(null, Validators.required),
        valeurEstimee: new FormControl(0, [Validators.required, Validators.min(1)]),
        documentLegalRef: new FormControl(null),
        dateEnregistrement: new FormControl(this.formatDate(new Date()), Validators.required),
        lienCompteBloque: new FormControl(null),
        statut: new FormControl('Actif', Validators.required)
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.garantiePretData?.id,
      demandeCreditId: this.garantiePretData?.demandeCreditId,
      typeGarantieId: this.garantiePretData?.typeGarantieId,
      descriptionBien: this.garantiePretData?.descriptionBien,
      titulaireClientId: this.garantiePretData?.titulaireClientId,
      valeurEstimee: this.garantiePretData?.valeurEstimee,
      documentLegalRef: this.garantiePretData?.documentLegalRef,
      dateEnregistrement: this.formatDate(this.garantiePretData?.dateEnregistrement),
      lienCompteBloque: this.garantiePretData?.lienCompteBloque,
      statut: this.garantiePretData?.statut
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

    // Mapping pour l'affichage dans la liste (simplifié pour le mock)
    formValue.typeGarantieNom = this.typesGarantie.find(t => t.id === formValue.typeGarantieId)?.nom;
    formValue.titulaireClientNom = this.titulairesClient.find(c => c.id === formValue.titulaireClientId)?.nom;
    formValue.demandeCreditRef = this.demandesCredit.find(d => d.id === formValue.demandeCreditId)?.ref;


    if (this.isEditMode) {
      this.activeModal.close(formValue);
    } else {
      // Création - générer un ID (GPT_ID)
      formValue.id = 'GPT' + String(Math.floor(Math.random() * 10000)).padStart(4, '0');
      formValue.dateEnregistrement = new Date(formValue.dateEnregistrement);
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
