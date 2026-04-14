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
  selector: 'app-form-incident-majeur',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-incident-majeur.component.html',
  styleUrls: ['./form-incident-majeur.component.scss'],
})
export class FormIncidentMajeurComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  domaines = ['Crédit', 'Opérationnel', 'Informatique & Cyber', 'Fraude'] // Subset de 8.06

  // Mock des scénarios de risque pertinents (CRE_ID)
  scenariosRisque = [
    { id: 'E001', nom: 'Erreur de saisie manuelle (Opérationnel)' },
    { id: 'E002', nom: 'Concentration du portefeuille (Crédit)' },
    { id: 'E003', nom: 'Attaque par rançongiciel (IT & Cyber)' },
    { id: 'E004', nom: 'Panne de courant majeure (Opérationnel)' },
  ]

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    const now = this.datePipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')

    if (this.isSearch) {
      this.form = new FormGroup({
        creDomaineRisque: new FormControl(null),
        incRTOAtteint: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        creId: new FormControl(null, Validators.required),
        incDateDébut: new FormControl(now, Validators.required),
        incDateFin: new FormControl(null, Validators.required),
        incImpactFinancier: new FormControl(0, [
          Validators.required,
          Validators.min(0),
        ]),
        incDescription: new FormControl(null, Validators.required),
        incDéclarationAutorité: new FormControl(false, Validators.required),
        incRTOAtteint: new FormControl(false, Validators.required),
        incRPOAtteint: new FormControl(false, Validators.required),
        // Champ pour le REX (non persistant dans 8.07, mais nécessaire pour la remédiation)
        commentairePostMortem: new FormControl(null),
      })
    }
  }

  editForm() {
    const dateDebut =
      this.modelData?.incDateDébut instanceof Date
        ? this.datePipe.transform(
            this.modelData.incDateDébut,
            'yyyy-MM-ddTHH:mm'
          )
        : this.modelData?.incDateDébut
    const dateFin =
      this.modelData?.incDateFin instanceof Date
        ? this.datePipe.transform(this.modelData.incDateFin, 'yyyy-MM-ddTHH:mm')
        : this.modelData?.incDateFin

    this.form.patchValue({
      id: this.modelData?.id,
      creId: this.modelData?.creId,
      incDateDébut: dateDebut,
      incDateFin: dateFin,
      incImpactFinancier: this.modelData?.incImpactFinancier,
      incDescription: this.modelData?.incDescription,
      incDéclarationAutorité: this.modelData?.incDéclarationAutorité,
      incRTOAtteint: this.modelData?.incRTOAtteint,
      incRPOAtteint: this.modelData?.incRPOAtteint,
    })

    // En mode édition, les dates et la description initiale sont souvent verrouillées
    if (this.isEditMode) {
      this.form.get('incDateDébut')?.disable()
      this.form.get('creId')?.disable()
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

    if (this.isEditMode) {
      console.log(
        'Rapport post-mortem mis à jour, clôture du REX si nécessaire.'
      )
      this.activeModal.close(formValue)
    } else {
      formValue.id =
        'I' + String(Math.floor(Math.random() * 100)).padStart(3, '0')
      // Vérification: La date de fin ne doit pas être antérieure à la date de début
      if (
        new Date(formValue.incDateFin).getTime() <=
        new Date(formValue.incDateDébut).getTime()
      ) {
        alert(
          "La date de fin doit être postérieure à la date de début de l'incident."
        )
        return
      }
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
    if (field?.hasError('min')) {
      return "L'impact financier ne peut être négatif"
    }
    return ''
  }

  getScenarioNom(id: string): string {
    const scenario = this.scenariosRisque.find((s) => s.id === id)
    return scenario ? scenario.nom : 'Scénario Inconnu'
  }
}
