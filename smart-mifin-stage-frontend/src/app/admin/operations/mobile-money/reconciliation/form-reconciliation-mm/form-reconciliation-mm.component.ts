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
  selector: 'app-form-reconciliation-mm',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-reconciliation-mm.component.html',
  styleUrls: ['./form-reconciliation-mm.component.scss'],
})
export class FormReconciliationMmComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false // Utilisé principalement pour la consultation/validation
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  comptesFloat = [
    { id: 1, nom: 'Float Airtel Money' },
    { id: 2, nom: 'Float Orange Money' },
  ]

  statutsRapprochement = ['Réconcilié', 'Écart en attente', 'Échec'] // RMM_STATUT [4]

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
        statut: new FormControl(null),
        dateRapprochement: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        pcoId: new FormControl({ value: null, disabled: true }),
        dateRapprochement: new FormControl({ value: null, disabled: true }),
        nbTrxSysteme: new FormControl({ value: null, disabled: true }),
        nbTrxOperateur: new FormControl({ value: null, disabled: true }),
        montantCashinSysteme: new FormControl({ value: null, disabled: true }),
        montantCashinOperateur: new FormControl({
          value: null,
          disabled: true,
        }),
        ecartFinal: new FormControl({ value: null, disabled: true }),
        statut: new FormControl(null, Validators.required),
        dateValidation: new FormControl(null),
        fichierOperateurRef: new FormControl({ value: null, disabled: true }),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      pcoId: this.modelData?.pcoId,
      dateRapprochement: this.datePipe.transform(
        this.modelData?.dateRapprochement,
        'yyyy-MM-dd'
      ),
      nbTrxSysteme: this.modelData?.nbTrxSysteme,
      nbTrxOperateur: this.modelData?.nbTrxOperateur,
      montantCashinSysteme: this.modelData?.montantCashinSysteme,
      montantCashinOperateur: this.modelData?.montantCashinOperateur,
      ecartFinal: this.modelData?.ecartFinal,
      statut: this.modelData?.statut,
      dateValidation: this.modelData?.dateValidation
        ? this.datePipe.transform(
            this.modelData.dateValidation,
            'yyyy-MM-ddTHH:mm'
          )
        : null,
      fichierOperateurRef: this.modelData?.fichierOperateurRef,
    })

    // En mode consultation/traitement, on autorise l'édition du statut et de la validation
    if (this.isEditMode) {
      this.form.get('statut')?.enable()
      this.form.get('dateValidation')?.enable()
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

    // Si le statut est passé à 'Réconcilié' et qu'il n'y a pas de date de validation, on l'ajoute
    if (formValue.statut === 'Réconcilié' && !formValue.dateValidation) {
      formValue.dateValidation = new Date().toISOString()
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
