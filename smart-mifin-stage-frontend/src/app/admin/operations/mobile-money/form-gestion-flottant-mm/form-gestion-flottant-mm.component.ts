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
  selector: 'app-form-gestion-flottant-mm',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-gestion-flottant-mm.component.html',
  styleUrls: ['./form-gestion-flottant-mm.component.scss'],
})
export class FormGestionFlottantMmComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  comptesFloat = [
    { id: 1, nom: 'Float Airtel Money' },
    { id: 2, nom: 'Float Orange Money' },
  ]

  statutsAlerte = ['Normal', 'Alerte Seuil Bas', 'Alerte Seuil Haut']

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        pcoId: new FormControl(null),
        fltStatutAlerte: new FormControl(null),
        fltDateHeureMin: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        pcoId: new FormControl(null, Validators.required),
        fltDateHeure: new FormControl(null, Validators.required),
        fltSoldeMmOperateur: new FormControl(null, [
          Validators.required,
          Validators.min(0),
        ]),
        fltSoldeSysteme: new FormControl(null, [
          Validators.required,
          Validators.min(0),
        ]),
        fltEcart: new FormControl({ value: 0, disabled: true }),
        fltStatutAlerte: new FormControl({ value: 'Normal', disabled: true }),
        fltMouvementReappro: new FormControl(0, Validators.min(0)),
      })

      this.form
        .get('fltSoldeMmOperateur')
        ?.valueChanges.subscribe(() => this.calculateEcart())
      this.form
        .get('fltSoldeSysteme')
        ?.valueChanges.subscribe(() => this.calculateEcart())
    }
  }

  calculateEcart() {
    const soldeOperateur = this.form.get('fltSoldeMmOperateur')?.value || 0
    const soldeSysteme = this.form.get('fltSoldeSysteme')?.value || 0
    const ecart = soldeOperateur - soldeSysteme
    this.form.get('fltEcart')?.setValue(ecart, { emitEvent: false })
    // Logique simplifiée pour l'alerte (normalement basée sur P.15. REGLES_PLAFONDS_LBCFT)
    if (soldeOperateur < 200000 && soldeOperateur > 0) {
      this.form
        .get('fltStatutAlerte')
        ?.setValue('Alerte Seuil Bas', { emitEvent: false })
    } else {
      this.form.get('fltStatutAlerte')?.setValue('Normal', { emitEvent: false })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      pcoId: this.modelData?.pcoId,
      fltDateHeure: this.modelData?.fltDateHeure
        ? this.datePipe.transform(
            this.modelData.fltDateHeure,
            'yyyy-MM-ddTHH:mm'
          )
        : null,
      fltSoldeMmOperateur: this.modelData?.fltSoldeMmOperateur,
      fltSoldeSysteme: this.modelData?.fltSoldeSysteme,
      fltEcart: this.modelData?.fltEcart,
      fltStatutAlerte: this.modelData?.fltStatutAlerte,
      fltMouvementReappro: this.modelData?.fltMouvementReappro,
    })
    // En mode édition (consultation/manuel), autoriser l'édition des champs, mais le système est souvent la source unique.
    if (this.isEditMode) {
      this.form.enable()
      this.form.get('fltStatutAlerte')?.disable()
      this.form.get('fltEcart')?.disable()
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

    // Récupérer les champs calculés désactivés
    formValue.fltEcart = this.form.get('fltEcart')?.value
    formValue.fltStatutAlerte = this.form.get('fltStatutAlerte')?.value

    if (this.isEditMode) {
      this.activeModal.close(formValue)
    } else {
      formValue.id =
        'F' + String(Math.floor(Math.random() * 1000)).padStart(3, '0')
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
      return 'La valeur doit être positive ou nulle'
    }
    return ''
  }
}
