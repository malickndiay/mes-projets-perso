import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-groupesolidarite',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './form-groupesolidarite.component.html',
  styleUrls: ['./form-groupesolidarite.component.scss'] // ✅ corrigé : styleUrl ➜ styleUrls
})
export class FormGroupesolidariteComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() groupeData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // ✅ Liste mockée de responsables (à remplacer par un service plus tard)
  responsables = [
    { id: 'RES001', nom: 'Aminata DIOP' },
    { id: 'RES002', nom: 'Moussa SARR' },
    { id: 'RES003', nom: 'Ibrahima FALL' },
    { id: 'RES004', nom: 'Fatou NDIAYE' },
    { id: 'RES005', nom: 'Mariama SY' },
    { id: 'RES006', nom: 'Ousmane GUEYE' },
    { id: 'RES007', nom: 'Khadim BA' },
    { id: 'RES008', nom: 'Abdoulaye TRAORE' },
    { id: 'RES009', nom: 'Aissatou DIALLO' },
    { id: 'RES010', nom: 'Mamadou KANE' }
  ];

  statuts = [
    { code: 'ACTIF', libelle: 'Actif' },
    { code: 'INACTIF', libelle: 'Inactif' },
    { code: 'EN_ATTENTE_VALIDATION', libelle: 'En attente de validation' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.groupeData && this.isEditMode) {
      this.editForm();
    }
  }

  /** 🧩 Initialisation du formulaire */
  private initForm() {
    this.form = new FormGroup({
      GroupeId: new FormControl({ value: null, disabled: true }),
      NomGroupe: new FormControl(null, [
        Validators.required,
        Validators.maxLength(100)
      ]),
      DateCreation: new FormControl(this.formatDate(new Date()), Validators.required),
      ResponsableGroupe: new FormControl(null, Validators.required),
      NombreMembres: new FormControl(0, [
        Validators.min(1),
        Validators.max(1000)
      ]),
      StatutGroupe: new FormControl('EN_ATTENTE_VALIDATION', Validators.required),
      ZoneIntervention: new FormControl(null, [
        Validators.maxLength(100)
      ]),
      Commentaires: new FormControl(null, [
        Validators.maxLength(500)
      ])
    });
  }

  /** 🧩 Pré-remplissage du formulaire en mode édition */
  private editForm() {
    this.form.patchValue({
      GroupeId: this.groupeData?.GroupeId,
      NomGroupe: this.groupeData?.NomGroupe,
      DateCreation: this.formatDate(this.groupeData?.DateCreation),
      ResponsableGroupe: this.groupeData?.ResponsableGroupe,
      NombreMembres: this.groupeData?.NombreMembres || 0,
      StatutGroupe: this.groupeData?.StatutGroupe,
      ZoneIntervention: this.groupeData?.ZoneIntervention,
      Commentaires: this.groupeData?.Commentaires
    });
  }

  /** 🧩 Formatage de la date en yyyy-MM-dd */
  private formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /** 💾 Sauvegarde du groupe (création ou édition) */
  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.getRawValue();

    // Si création, générer un ID
    if (!this.isEditMode && !formValue.GroupeId) {
      formValue.GroupeId = 'GRP' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    }

    formValue.DateCreation = new Date(formValue.DateCreation);

    this.activeModal.close(formValue);
  }

  /** ❌ Fermer la modale sans sauvegarder */
  close() {
    this.activeModal.dismiss('cancel');
  }

  /** 🚨 Vérifie si un champ est invalide */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  /** 💬 Messages d’erreur de validation */
  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    if (field?.hasError('maxlength')) {
      const maxLength = field.errors?.['maxlength'].requiredLength;
      return `La longueur maximale est de ${maxLength} caractères`;
    }
    if (field?.hasError('min')) {
      return 'Le nombre de membres doit être au moins 1';
    }
    if (field?.hasError('max')) {
      return 'Le nombre de membres ne peut pas dépasser 1000';
    }
    return '';
  }
}
