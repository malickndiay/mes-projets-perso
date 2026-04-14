import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
} from '@angular/core'
import { CommonModule, DatePipe } from '@angular/common'
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'app-form-alerte-lbcft',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-alerte-lbcft.component.html',
  styleUrls: ['./form-alerte-lbcft.component.scss'],
})
export class FormAlerteLBCFTComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false // Mode Enquête
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  statutsAlerte = [
    'Ouverte',
    'En Enquête',
    'Faux Positif',
    'Clôturée (avec décision)',
  ]
  niveauxRisque = ['Faible', 'Moyen', 'Élevé']

  agentsConformite = [
    { id: 401, nom: 'Responsable Conformité (AG004)' },
    { id: 402, nom: 'Analyste Risque (AG005)' },
  ]

  typologies = [
    { id: 1, nom: 'STRUC-DEP (Structuration dépôts en espèces)' },
    { id: 2, nom: 'VIRT-RISK (Virements sortants répétés vers pays à risque)' },
    { id: 3, nom: 'PIC-ACTV (Pics d’activité soudains non justifiés)' },
  ] // Basé sur P.30 [5]

  // Simulateur de décision 8.02 pour affichage
  decisionsPossibles = [
    'Clôture sans suite',
    'Refus transaction',
    'Vigilance Renforcée',
    'Déclaration de Soupçon (DS)',
    "Gel d'Avoirs",
  ] // Basé sur DEC_LBC_ACTION [6]

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        cliId: new FormControl(null),
        typLbcId: new FormControl(null),
        alrStatut: new FormControl(null),
        alrNiveauRisque: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        cliId: new FormControl({ value: null, disabled: true }),
        nomClient: new FormControl({ value: null, disabled: true }),
        alrDateHeure: new FormControl({ value: null, disabled: true }),
        nomTypologie: new FormControl({ value: null, disabled: true }),
        alrDescription: new FormControl({ value: null, disabled: true }),

        // Champs de gestion de l'enquête
        alrStatut: new FormControl(null, Validators.required),
        alrNiveauRisque: new FormControl(null, Validators.required),
        alrAgentConformiteId: new FormControl(null, Validators.required),
        decLbcId: new FormControl(null), // Référence à 8.02 après clôture

        // Champs de décision (non persistés directement dans 8.01 mais pour la clôture)
        decisionAction: new FormControl(null, Validators.required),
        justificationEnquete: new FormControl(null, Validators.required),
        declarationDS: new FormControl(false),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      cliId: this.modelData?.cliId,
      nomClient: this.modelData?.nomClient,
      alrDateHeure: this.modelData?.alrDateHeure
        ? this.datePipe.transform(this.modelData.alrDateHeure, 'short')
        : null,
      nomTypologie: this.modelData?.nomTypologie,
      alrDescription: this.modelData?.alrDescription,
      alrStatut: this.modelData?.alrStatut,
      alrNiveauRisque: this.modelData?.alrNiveauRisque,
      alrAgentConformiteId: this.modelData?.alrAgentConformiteId,
    })

    // Forcer le statut à "En Enquête" si l'alerte est ouverte et qu'on démarre l'édition
    if (this.modelData?.alrStatut === 'Ouverte') {
      this.form.get('alrStatut')?.setValue('En Enquête')
    }

    // Si l'alerte est déjà clôturée, désactiver les champs de décision
    if (
      this.modelData?.alrStatut.includes('Clôturée') ||
      this.modelData?.alrStatut.includes('Faux Positif')
    ) {
      this.form.get('alrStatut')?.disable()
      this.form.get('decisionAction')?.disable()
      this.form.get('justificationEnquete')?.disable()
      this.form.get('declarationDS')?.disable()
    }
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach((key) => {
        this.form.get(key)?.markAsTouched()
      })
      return
    }
    const formValue = this.form.getRawValue()

    if (
      formValue.alrStatut.includes('Clôturée') &&
      !formValue.justificationEnquete
    ) {
      alert("La clôture nécessite une justification d'enquête.")
      return
    }

    // Simuler la création de la décision 8.02 lors de la clôture
    if (formValue.alrStatut.includes('Clôturée')) {
      formValue.decLbcId = 'D' + this.modelData?.id.substring(1) + '-CLO' // Décision simulée
      console.log('Création de la Décision LBC/FT (8.02) :', {
        alerteId: this.modelData?.id,
        action: formValue.decisionAction,
        justification: formValue.justificationEnquete,
        declarationDS: formValue.declarationDS,
      })
    }

    this.activeModal.close(formValue)
  }

  doSearch() {
    this.search.emit(this.form.value)
  }

  close() {
    this.activeModal.dismiss('cancel')
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName)
    // Utilise getRawValue pour inclure les champs désactivés dans le check des erreurs de dépendance si nécessaire
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName)
    if (field?.hasError('required')) {
      return 'Ce champ est requis'
    }
    return ''
  }
}
