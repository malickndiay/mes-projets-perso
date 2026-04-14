import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
} from '@angular/core'
import { CommonModule } from '@angular/common'
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'app-form-type-frais',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-type-frais.component.html',
  styleUrl: './form-type-frais.component.scss',
})
export class FormTypeFraisComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  statuts = [
    { code: 'Actif', libelle: 'Actif' },
    { code: 'Inactif', libelle: 'Inactif' },
    { code: 'En Révision', libelle: 'En Révision' },
  ]

  applicableAOptions = ['Crédit', 'Épargne', 'Transaction']

  baseCalculOptions = [
    'Montant fixe',
    'Pourcentage du capital',
    'Pourcentage du montant en retard',
    'Pourcentage du montant emprunté',
  ]

  ngOnInit() {
    this.initForm()
    if (this.modelData && this.isEditMode) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        id: new FormControl(null),
        nom: new FormControl(null),
        applicableA: new FormControl(null),
        statut: new FormControl(null),
        compteComptable: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        nom: new FormControl(null, Validators.required),
        statut: new FormControl('En Révision', Validators.required),
        applicableA: new FormControl('Crédit', Validators.required),
        baseCalcul: new FormControl('Montant fixe', Validators.required),
        compteComptable: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^\d{6}$/)
        ]),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      nom: this.modelData?.nom,
      statut: this.modelData?.statut,
      applicableA: this.modelData?.applicableA,
      baseCalcul: this.modelData?.baseCalcul,
      compteComptable: this.modelData?.compteComptable,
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
      this.activeModal.close(formValue)
    } else {
      formValue.id = Math.floor(Math.random() * 100)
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
    if (field?.hasError('pattern') && fieldName === 'compteComptable') {
      return 'Format GL invalide (6 chiffres requis)'
    }
    return ''
  }
}
