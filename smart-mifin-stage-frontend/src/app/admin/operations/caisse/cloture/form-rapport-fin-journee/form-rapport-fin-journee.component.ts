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
  selector: 'app-form-rapport-fin-journee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-rapport-fin-journee.component.html',
  styleUrls: ['./form-rapport-fin-journee.component.scss'],
})
export class FormRapportFinJourneeComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  caisses = [
    { id: 1, nom: 'Caisse Principale 1' },
    { id: 2, nom: 'Guichet Mobile X' },
  ]

  utilisateurs = [
    { id: 501, nom: "Agent SOW (Chef d'Agence)" },
    { id: 503, nom: 'Agent MBENGUE (Superviseur)' },
  ]

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        caiId: new FormControl(null),
        rfjDateCloture: new FormControl(null),
        rfjStatutConforme: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        caiId: new FormControl({ value: null, disabled: true }),
        rfjDateCloture: new FormControl({ value: null, disabled: true }),
        rfjSoldeThéorique: new FormControl({ value: null, disabled: true }),
        rfjSoldePhysique: new FormControl(null, [
          Validators.required,
          Validators.min(0),
        ]),
        rfjEcart: new FormControl({ value: null, disabled: true }),
        rfjStatutConforme: new FormControl({ value: null, disabled: true }),
        rfjMotifEcart: new FormControl(null),
        rfjCompteurBilletage: new FormControl(null),
        rfjValidateurId: new FormControl(null, Validators.required),
      })
    }

    // Logique pour forcer le motif d'écart si non conforme
    this.form.get('rfjStatutConforme')?.valueChanges.subscribe((conforme) => {
      const motifControl = this.form.get('rfjMotifEcart')
      if (conforme === false) {
        motifControl?.setValidators([Validators.required])
      } else {
        motifControl?.clearValidators()
      }
      motifControl?.updateValueAndValidity()
    })

    // Calcul de l'écart dynamique
    if (!this.isSearch) {
      this.form
        .get('rfjSoldePhysique')
        ?.valueChanges.subscribe(() => this.calculateEcartAndConformity())
    }
  }

  calculateEcartAndConformity() {
    const theorique = this.form.get('rfjSoldeThéorique')?.value || 0
    const physique = this.form.get('rfjSoldePhysique')?.value || 0
    const ecart = physique - theorique // Note: Le source utilise (Théorique - Physique), nous gardons la logique du code précédent (Physique - Théorique) pour l'affichage de l'écart.
    // RMM_ECART = Théorique - Physique [4] -> Inversons la logique pour coller à la source.
    const ecartSource = theorique - physique

    this.form.get('rfjEcart')?.setValue(ecartSource, { emitEvent: false })

    // Simuler la règle de tolérance (ex: Écart max toléré = 1000 FCFA)
    const toleranceMax = 1000
    const conforme = Math.abs(ecartSource) <= toleranceMax
    this.form.get('rfjStatutConforme')?.setValue(conforme, { emitEvent: false })
  }

  editForm() {
    const datePipe = new DatePipe('en-US')

    this.form.patchValue({
      id: this.modelData?.id,
      caiId: this.modelData?.caiId,
      rfjDateCloture: this.modelData?.rfjDateCloture
        ? datePipe.transform(this.modelData.rfjDateCloture, 'yyyy-MM-ddTHH:mm')
        : null,
      rfjSoldeThéorique: this.modelData?.rfjSoldeThéorique,
      rfjSoldePhysique: this.modelData?.rfjSoldePhysique,
      rfjEcart: this.modelData?.rfjEcart,
      rfjStatutConforme: this.modelData?.rfjStatutConforme,
      rfjMotifEcart: this.modelData?.rfjMotifEcart,
      rfjCompteurBilletage: JSON.stringify(
        JSON.parse(this.modelData?.rfjCompteurBilletage || '{}'),
        null,
        2
      ), // Affichage JSON formaté
      rfjValidateurId: this.modelData?.rfjValidateurId,
    })

    // En mode édition/consultation, seul le solde physique (pour correction manuelle) et la validation peuvent être ajustés.
    if (this.isEditMode) {
      this.form.get('rfjSoldePhysique')?.enable()
      this.form.get('rfjValidateurId')?.enable()
      this.form.get('rfjMotifEcart')?.enable()
      this.form.get('rfjCompteurBilletage')?.disable() // Non éditable ici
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

    // Récupérer les champs désactivés (écarts calculés)
    formValue.rfjEcart = this.form.get('rfjEcart')?.value
    formValue.rfjStatutConforme = this.form.get('rfjStatutConforme')?.value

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
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName)
    if (field?.hasError('required')) {
      return 'Ce champ est requis'
    }
    if (field?.hasError('min')) {
      return 'Le solde physique ne peut être négatif'
    }
    return ''
  }

  getBilletageDisplay(): any {
    try {
      return JSON.parse(this.modelData?.rfjCompteurBilletage || '{}')
    } catch (e) {
      return { Erreur: 'Format de billetage invalide' }
    }
  }
}
