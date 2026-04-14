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
  selector: 'app-form-agence',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-agence.component.html',
  styleUrls: ['./form-agence.component.scss'],
})
export class FormAgenceComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  institution = { id: 1, nom: 'MicroFinance Sahel', code: 'SFL001' }

  typesPointsService = [
    { id: 1, nom: 'Siège Social', estAgence: true },
    { id: 2, nom: 'Agence Régionale', estAgence: true },
    { id: 3, nom: 'Point de Service Décentralisé', estAgence: false },
  ] // Basé sur P.35 [6, 7]

  directeurs = [
    { id: 'AG002', nom: 'DIOP (Mamadou)' },
    { id: 'AG005', nom: 'FAYE (Aly)' },
    { id: 'AG008', nom: 'BITEGHE (Fatou)' },
  ] // Basé sur C.7.01 [4, 5]

  statuts = ['Actif', 'Fermé', 'En Construction'] // AGE_STATUT [4]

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
        nom: new FormControl(null),
        code: new FormControl(null),
        statut: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        instId: new FormControl(this.institution.id), // Par défaut l'IMF unique
        code: new FormControl(null, [
          Validators.required,
          Validators.maxLength(5),
        ]),
        nom: new FormControl(null, Validators.required),
        tpsId: new FormControl(2, Validators.required),
        adresseComplete: new FormControl(null, Validators.required),
        geolocalisation: new FormControl(null),
        dateOuverture: new FormControl(today, Validators.required),
        statut: new FormControl('Actif', Validators.required),
        directeurId: new FormControl(null, Validators.required),
        compteBancaire: new FormControl(null, Validators.required),
        zoneGéographique: new FormControl(null, Validators.required),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      instId: this.modelData?.instId,
      code: this.modelData?.code,
      nom: this.modelData?.nom,
      tpsId: this.modelData?.tpsId,
      adresseComplete: this.modelData?.adresseComplete,
      geolocalisation: this.modelData?.geolocalisation,
      dateOuverture: this.datePipe.transform(
        this.modelData?.dateOuverture,
        'yyyy-MM-dd'
      ),
      statut: this.modelData?.statut,
      directeurId: this.modelData?.directeurId,
      compteBancaire: this.modelData?.compteBancaire,
      zoneGéographique: this.modelData?.zoneGéographique,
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
      formValue.id = Math.floor(Math.random() * 10) + 4 // Nouvel ID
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
    if (field?.hasError('maxlength')) {
      return 'Le code est trop long (max 5 caractères)'
    }
    return ''
  }
}
