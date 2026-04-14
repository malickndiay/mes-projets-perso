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
  selector: 'app-form-cartographie-risque-entite',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-cartographie-risque-entite.component.html',
  styleUrls: ['./form-cartographie-risque-entite.component.scss'],
})
export class FormCartographieRisqueEntiteComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  domaines = [
    'Crédit',
    'Liquidité',
    'Taux',
    'Opérationnel',
    'Informatique & Cyber',
    'Conformité',
    'LBC/FT',
  ] // CRE_DOMAINE_RISQUE [1]
  niveauxRisque = [
    // Basé sur P.33 NIVEAUX_RISQUE_INSTITUTIONNEL [4]
    { id: 4, nom: 'Critique' },
    { id: 3, nom: 'Élevé' },
    { id: 2, nom: 'Modéré' },
    { id: 1, nom: 'Faible' },
  ]
  probabilites = ['Très Faible', 'Faible', 'Moyen', 'Fort'] // CRE_PROBABILITE [4]
  impacts = ['Négligeable', 'Mineur', 'Majeur', 'Catastrophique'] // CRE_IMPACT [4]

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd')

    if (this.isSearch) {
      this.form = new FormGroup({
        creDomaineRisque: new FormControl(null),
        nivRiskIdResiduel: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        creDomaineRisque: new FormControl(null, Validators.required),
        creDescriptionScenario: new FormControl(null, Validators.required),
        // Risque Inhérent (avant mitigation)
        nivRiskIdInherent: new FormControl(3, Validators.required), // Par défaut Élevé
        creProbabilite: new FormControl('Moyen', Validators.required),
        creImpact: new FormControl('Majeur', Validators.required),
        // Risque Résiduel (après mitigation)
        nivRiskIdResiduel: new FormControl(2, Validators.required),
        creContrôlesExistants: new FormControl(null, Validators.required),
        crePlanMitigation: new FormControl(null, Validators.required),
        creDateRevue: new FormControl(today, Validators.required),
      })
    }
  }

  editForm() {
    const dateRevue =
      this.modelData?.creDateRevue instanceof Date
        ? this.datePipe.transform(this.modelData.creDateRevue, 'yyyy-MM-dd')
        : this.modelData?.creDateRevue

    this.form.patchValue({
      id: this.modelData?.id,
      creDomaineRisque: this.modelData?.creDomaineRisque,
      creDescriptionScenario: this.modelData?.creDescriptionScenario,
      nivRiskIdInherent: this.modelData?.nivRiskIdInherent,
      creProbabilite: this.modelData?.creProbabilite,
      creImpact: this.modelData?.creImpact,
      nivRiskIdResiduel: this.modelData?.nivRiskIdResiduel,
      creContrôlesExistants: this.modelData?.creContrôlesExistants,
      crePlanMitigation: this.modelData?.crePlanMitigation,
      creDateRevue: dateRevue,
    })
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach((key) => {
        this.form.get(key)?.markAsTouched()
      })
      return
    }
    const formValue = this.form.getRawValue()

    if (this.isEditMode) {
      // Si c'est une revue, mettons à jour la date de revue
      formValue.creDateRevue = this.datePipe.transform(new Date(), 'yyyy-MM-dd')
      this.activeModal.close(formValue)
    } else {
      formValue.id =
        'E' + String(Math.floor(Math.random() * 100)).padStart(3, '0')
      this.activeModal.close(formValue)
    }
  }

  doSearch() {
    this.search.emit(this.form.value)
  }

  close() {
    this.activeModal.dismiss('cancel')
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName)
    if (field?.hasError('required')) {
      return 'Ce champ est requis'
    }
    return ''
  }

  getNiveauNom(id: number): string {
    const niveau = this.niveauxRisque.find((n) => n.id === id)
    return niveau ? niveau.nom : 'N/A'
  }
}
