import {Component, EventEmitter, Input, OnInit, Output, inject, ViewChild,} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {NgbActiveModal, NgbNavModule,NgbNav} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-client',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgbNavModule],
  templateUrl: './form-client.component.html',
  styleUrl: './form-client.component.scss'
})
export class FormClientComponent implements OnInit {
  activeModal = inject(NgbActiveModal);

  @ViewChild('nav') nav!: NgbNav;

  form!: FormGroup;
  activeId = 1;

  @Input() isSearch: boolean = false;
  @Input() clientData: any;
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  typesClient = [
    { code: 'PHYSIQUE', libelle: 'Personne Physique' },
    { code: 'MORALE', libelle: 'Personne Morale' }
  ];

  segments = [
    'Urbain - Informel',
    'Urbain - Commerce',
    'Urbain - Salarié',
    'Agriculteur/Rural',
    'Artisan',
    'Commerçante',
    'Transporteur',
    'Éleveur',
    'Groupe Solidaire',
    'Coopérative',
    'GIE',
    'MSME - Agriculture',
    'PEP (à vigilance renforcée)'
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

  statuts = [
    { code: 'Actif', libelle: 'Actif' },
    { code: 'Inactif', libelle: 'Inactif' },
    { code: 'Suspendu', libelle: 'Suspendu' },
    { code: 'Radié', libelle: 'Radié' }
  ];

  statutsKYC = [
    { code: 'En cours', libelle: 'En cours' },
    { code: 'Validé', libelle: 'Validé' },
    { code: 'Expiré', libelle: 'Expiré' },
    { code: 'Suspendu', libelle: 'Suspendu' }
  ];

  nationalites = [
    { name: 'SENEGALAISE', description: 'Sénégalaise' },
    { name: 'FRANCAISE', description: 'Française' },
    { name: 'AMERICAINE', description: 'Américaine' },
  ];

  situationFamiliale = [
    { name: 'CELIBATAIRE', description: 'Célibataire' },
    { name: 'MARIE', description: 'Marié' },
    { name: 'DIVORCE', description: 'Divorcé' },
    { name: 'VEUF', description: 'Veuf' },
  ];

  ngOnInit() {
    this.initForm();
    if (this.clientData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        id: new FormControl(null),
        type: new FormControl(null),
        nom: new FormControl(null),
        prenom: new FormControl(null),
        telephone: new FormControl(null),
        email: new FormControl(null),
        segment: new FormControl(null),
        statutKYC: new FormControl(null),
        statut: new FormControl(null),
        agence: new FormControl(null),
        dateCreation: new FormControl(null)
      });
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        type: new FormControl('PHYSIQUE', Validators.required),
        nom: new FormControl(null, Validators.required),
        prenom: new FormControl(null),
        telephone: new FormControl(null, [Validators.required, Validators.pattern(/^\+?[0-9\s\-]{8,20}$/)]),
        email: new FormControl(null, [Validators.email]),
        segment: new FormControl(null, Validators.required),
        statutKYC: new FormControl('En cours', Validators.required),
        dateCreation: new FormControl(this.formatDate(new Date()), Validators.required),
        statut: new FormControl('Actif', Validators.required),
        agence: new FormControl(null, Validators.required),
        soldeEpargne: new FormControl(0),
        creditEnCours: new FormControl(0),
        nationalite: new FormControl('SENEGALAISE'),
        situationFamiliale: new FormControl(null),
        profession: new FormControl(null),
        nombreEnfants: new FormControl(0),
        adresseComplete: new FormControl(null)
      });

      this.form.get('type')?.valueChanges.subscribe(type => {
        const prenomControl = this.form.get('prenom');
        if (type === 'PHYSIQUE') {
          prenomControl?.setValidators([Validators.required]);
        } else {
          prenomControl?.clearValidators();
        }
        prenomControl?.updateValueAndValidity();
      });
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.clientData?.id,
      type: this.clientData?.type,
      nom: this.clientData?.nom,
      prenom: this.clientData?.prenom,
      telephone: this.clientData?.telephone,
      email: this.clientData?.email,
      segment: this.clientData?.segment,
      statutKYC: this.clientData?.statutKYC,
      dateCreation: this.formatDate(this.clientData?.dateCreation),
      statut: this.clientData?.statut,
      agence: this.clientData?.agence,
      soldeEpargne: this.clientData?.soldeEpargne || 0,
      creditEnCours: this.clientData?.creditEnCours || 0,
      nationalite: this.clientData?.nationalite || 'SENEGALAISE',
      situationFamiliale: this.clientData?.situationFamiliale,
      profession: this.clientData?.profession,
      nombreEnfants: this.clientData?.nombreEnfants || 0,
      adresseComplete: this.clientData?.adresseComplete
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
    console.log('Save called, isEditMode:', this.isEditMode);
    if (this.form.invalid) {
      console.log('Form is invalid');
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.getRawValue();
    console.log('Form value:', formValue);
    
    const clientData: any = {
      nom: formValue.nom,
      prenom: formValue.prenom || null,
      telephone: formValue.telephone,
      email: formValue.email || null,
      actif: true
    };

    if (formValue.adresseComplete) {
      clientData.adresse = formValue.adresseComplete;
    }

    if (this.isEditMode && formValue.id && !isNaN(parseInt(formValue.id))) {
      clientData.id = parseInt(formValue.id);
    }

    console.log('Client data to send:', clientData);
    this.activeModal.close(clientData);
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
    if (field?.hasError('email')) {
      return 'Email invalide';
    }
    if (field?.hasError('pattern')) {
      return 'Format invalide';
    }
    return '';
  }

  hasSearchCriteria(): boolean {
    return Object.values(this.form.value).some(value => value !== null && value !== '' && value !== undefined);
  }

  resetForm() {
    this.form.reset();
    if (!this.isSearch) {
      this.form.patchValue({
        type: 'PHYSIQUE',
        statutKYC: 'En cours',
        statut: 'Actif',
        dateCreation: this.formatDate(new Date()),
        soldeEpargne: 0,
        creditEnCours: 0,
        nationalite: 'SENEGALAISE',
        nombreEnfants: 0
      });
    }
  }

  goToStep(step: number) {
    this.activeId = step;
  }
}
