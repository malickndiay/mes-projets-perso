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
  selector: 'app-form-caisse-guichet',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-caisse-guichet.component.html',
  styleUrls: ['./form-caisse-guichet.component.scss'],
})
export class FormCaisseGuichetComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  statuts = ['Ouvert', 'Fermé', 'En Suspension']

  agences = [
    { id: 1, nom: 'Siège Central' },
    { id: 2, nom: 'Agence Thiès' },
    { id: 3, nom: 'Agence Rurale Nord' },
  ]

  caissiers = [
    { id: 501, nom: 'Agent SOW' },
    { id: 502, nom: 'Agent NDIAYE' },
    { id: 503, nom: 'Agent MBENGUE' },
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
        ageId: new FormControl(null),
        statut: new FormControl(null),
        utilisateurActuelId: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        nom: new FormControl(null, Validators.required),
        ageId: new FormControl(null, Validators.required),
        utilisateurActuelId: new FormControl(null, Validators.required),
        statut: new FormControl('Fermé', Validators.required),
        soldeOuverture: new FormControl(0, [
          Validators.required,
          Validators.min(0),
        ]),
        limiteMaxEspeces: new FormControl(1000000, [
          Validators.required,
          Validators.min(10000),
        ]),
        cptIdCompteBancaire: new FormControl('BNQ001', Validators.required),
        dateOuverture: new FormControl({ value: null, disabled: true }),
      })

      if (this.isEditMode) {
        this.form.get('ageId')?.disable()
        this.form.get('soldeOuverture')?.disable()
      }
    }
  }

  editForm() {
    const datePipe = new DatePipe('en-US')
    this.form.patchValue({
      id: this.modelData?.id,
      nom: this.modelData?.nom,
      ageId: this.modelData?.ageId,
      utilisateurActuelId: this.modelData?.utilisateurActuelId,
      statut: this.modelData?.statut,
      soldeOuverture: this.modelData?.soldeOuverture,
      limiteMaxEspeces: this.modelData?.limiteMaxEspeces,
      cptIdCompteBancaire: this.modelData?.cptIdCompteBancaire,
      dateOuverture: this.modelData?.dateOuverture
        ? datePipe.transform(this.modelData.dateOuverture, 'yyyy-MM-ddTHH:mm')
        : null,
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

    if (formValue.statut === 'Ouvert' && !this.isEditMode) {
      formValue.dateOuverture = new Date().toISOString()
    }

    if (this.isEditMode) {
      this.activeModal.close(formValue)
    } else {
      // Simuler la création d'une caisse
      formValue.id = Math.floor(Math.random() * 10) + 10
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
      return 'La valeur minimale est insuffisante'
    }
    return ''
  }
}
