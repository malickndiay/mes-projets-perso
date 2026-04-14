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
  selector: 'app-form-point-service',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-point-service.component.html',
  styleUrls: ['./form-point-service.component.scss'],
})
export class FormPointServiceComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  agences = [
    { id: 1, nom: 'Siège Central Dakar' },
    { id: 2, nom: 'Agence Thiès Sud' },
    { id: 3, nom: 'Agence Ziguinchor' },
  ] // Basé sur 12.01 AGENCE

  typesPointsService = [
    { id: 1, nom: 'Siège Social', estCaisse: true, estAgence: true },
    { id: 2, nom: 'Agence Régionale', estCaisse: true, estAgence: true },
    {
      id: 3,
      nom: 'Point de Service Décentralisé',
      estCaisse: true,
      estAgence: false,
    }, // Exemple du mock 207
    { id: 4, nom: 'Agent Terrain Mobile', estCaisse: true, estAgence: false }, // Basé sur P.35
  ]

  statuts = [true, false] // Actif/Inactif

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        nom: new FormControl(null),
        ageId: new FormControl(null),
        tpsId: new FormControl(null),
        estActif: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        ageId: new FormControl(null, Validators.required),
        tpsId: new FormControl(3, Validators.required), // Par défaut Point Décentralisé
        nom: new FormControl(null, Validators.required),
        adresse: new FormControl(null, Validators.required),
        horaireOuverture: new FormControl('08:00 - 15:00', Validators.required),
        estGuichetCaisse: new FormControl(true, Validators.required),
        estActif: new FormControl(true, Validators.required),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      ageId: this.modelData?.ageId,
      tpsId: this.modelData?.tpsId,
      nom: this.modelData?.nom,
      adresse: this.modelData?.adresse,
      horaireOuverture: this.modelData?.horaireOuverture,
      estGuichetCaisse: this.modelData?.estGuichetCaisse,
      estActif: this.modelData?.estActif,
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
      formValue.id = Math.floor(Math.random() * 10) + 104 // Nouvel ID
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
}
