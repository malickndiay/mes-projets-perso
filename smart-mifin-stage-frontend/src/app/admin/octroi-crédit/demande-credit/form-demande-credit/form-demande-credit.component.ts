import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// NOTE: L'interface DemandeCredit n'est pas importée conformément à la requête de l'utilisateur.

@Component({
  selector: 'app-form-demande-credit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-demande-credit.component.html',
  styleUrl: './form-demande-credit.component.scss'
})
export class FormDemandeCreditComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  form!: FormGroup;
  @Input() isSearch: boolean = false;
  @Input() demandeData: any; // Utilisation de 'any' pour éviter l'import du modèle
  @Input() isEditMode: boolean = false;
  @Output() search: EventEmitter<any> = new EventEmitter();
  @Output() submit: EventEmitter<any> = new EventEmitter();

  // Données de référence basées sur les sources [2, 3]
  statutsDemande = [
    { code: 1, libelle: 'Soumise' }, // DCR_STATUT_FINAL [4]
    { code: 2, libelle: 'En Instruction' },
    { code: 3, libelle: 'Approuvée' },
    { code: 4, libelle: 'Refusée' }, // Refusée pour DCR_MOTIF_REFUS [4]
    { code: 5, libelle: 'Décaissée' },
    { code: 6, libelle: 'Annulée' },
  ];

  periodicites = [ // P.8. PERIODICITES_REMBOURSEMENT [3]
    { id: 1, nom: 'Mensuelle' },
    { id: 2, nom: 'Hebdomadaire' },
    { id: 3, nom: 'Trimestrielle' },
    { id: 4, nom: 'In Fine' },
    { id: 5, nom: 'Saisonnier' },
  ];

  clients = [ // Exemples CLIENT_CORE [5]
    { id: 'CLI001', nom: 'DIOP Amadou' },
    { id: 'CLI005', nom: 'AgriPro Senegal SARL' },
    { id: 'CLI003', nom: 'BITEGHE Fatou' },
    { id: 'CLI010', nom: 'GUEYE Ousmane' },
  ];

  produits = [ // Exemples PRODUIT_BASE [6]
    { id: 'P001', nom: 'Crédit Agricole Saisonnier' },
    { id: 'P002', nom: 'Crédit Équipement' },
    { id: 'P003', nom: 'Crédit Éducation' },
  ];

  agents = [ // Agents Instructeurs (basé sur PERSONNEL [7])
    { id: 201, nom: 'Agent SARR' },
    { id: 205, nom: 'Agent NDIAYE' },
    { id: 305, nom: 'Chef DIOP' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.demandeData && this.isEditMode) {
      this.editForm();
    }
  }

  initForm() {
    if (this.isSearch) {
      // Formulaire de recherche (basé sur FormClientComponent isSearch [8])
      this.form = new FormGroup({
        id: new FormControl(null), // DCR_ID
        clientId: new FormControl(null), // CLI_ID [9]
        produitId: new FormControl(null), // PRD_ID [9]
        montantDemandeMin: new FormControl(null),
        montantDemandeMax: new FormControl(null),
        statutFinalId: new FormControl(null), // DCR_STATUT_FINAL [4]
        dateSoumissionMin: new FormControl(null),
        dateSoumissionMax: new FormControl(null),
        agentInstructeurId: new FormControl(null), // DCR_AGENT_INSTRUCTEUR_ID [4]
      });
    } else {
      // Formulaire d'ajout/modification (basé sur FormClientComponent [10])
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        clientId: new FormControl(null, Validators.required),
        produitId: new FormControl(null, Validators.required),
        montantDemande: new FormControl(null, [Validators.required, Validators.min(1000), Validators.max(50000000)]),
        dureeMois: new FormControl(12, [Validators.required, Validators.min(1), Validators.max(60)]),
        periodiciteId: new FormControl(1, Validators.required),
        objetCredit: new FormControl(null, [Validators.required, Validators.maxLength(255)]),
        dateSoumission: new FormControl(this.formatDate(new Date()), Validators.required),
        dateFinInstruction: new FormControl(null),
        statutFinalId: new FormControl(1, Validators.required), // 1: Soumise (par défaut)
        motifRefus: new FormControl(null),
        agentInstructeurId: new FormControl(null, Validators.required),
      });

      // Logique conditionnelle pour le motif de refus si le statut est "Refusée" (code 4)
      this.form.get('statutFinalId')?.valueChanges.subscribe(statusId => {
        const motifControl = this.form.get('motifRefus');
        if (statusId == 4) { // DCR_STATUT_FINAL = Refusée
          motifControl?.setValidators([Validators.required]);
        } else {
          motifControl?.clearValidators();
        }
        motifControl?.updateValueAndValidity();
      });
    }
  }

  editForm() {
    // Remplissage du formulaire pour la modification
    this.form.patchValue({
      id: this.demandeData?.id,
      clientId: this.demandeData?.clientId,
      produitId: this.demandeData?.produitId,
      montantDemande: this.demandeData?.montantDemande,
      dureeMois: this.demandeData?.dureeMois,
      periodiciteId: this.demandeData?.periodiciteId,
      objetCredit: this.demandeData?.objetCredit,
      dateSoumission: this.formatDate(this.demandeData?.dateSoumission),
      dateFinInstruction: this.formatDate(this.demandeData?.dateFinInstruction),
      statutFinalId: this.demandeData?.statutFinalId,
      motifRefus: this.demandeData?.motifRefus,
      agentInstructeurId: this.demandeData?.agentInstructeurId
    });
  }

  formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // Format YYYY-MM-DD pour les inputs date HTML
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }
    const formValue = this.form.getRawValue();

    // Ajout des attributs de nom pour l'affichage dans la table (similaire à l'enrichissement des données)
    formValue.clientNom = this.clients.find(c => c.id === formValue.clientId)?.nom;
    formValue.produitNom = this.produits.find(p => p.id === formValue.produitId)?.nom;
    formValue.periodiciteNom = this.periodicites.find(p => p.id === formValue.periodiciteId)?.nom;
    formValue.statutFinalNom = this.statutsDemande.find(s => s.code === formValue.statutFinalId)?.libelle;
    formValue.agentInstructeurNom = this.agents.find(a => a.id === formValue.agentInstructeurId)?.nom;

    if (!this.isEditMode) {
      // Génération ID (similaire à CLI + random [11])
      formValue.id = 'DR' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'); // DCR_ID [9]
      formValue.dateSoumission = new Date(formValue.dateSoumission);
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
    if (field?.hasError('maxlength')) {
      return `Maximum ${field.getError('maxlength').requiredLength} caractères autorisés`;
    }
    return '';
  }
}
