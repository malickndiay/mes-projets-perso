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
  selector: 'app-form-agent-terrain-reseau',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-agent-terrain-reseau.component.html',
  styleUrls: ['./form-agent-terrain-reseau.component.scss'],
})
export class FormAgentTerrainReseauComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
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

  employesInternes = [
    { id: 'AG001', nom: 'SARR (Amadou)' },
    { id: 'AG003', nom: 'ZAMBO (Fatou)' },
    { id: 'EXT00', nom: 'AUCUN (Agent Externe)' },
  ] // Basé sur 7.01 PERSONNEL

  kycStatuts = ['Validé', 'En cours', 'Suspendu'] // ATR_KYC_STATUT [1]
  statutsOperationnels = ['Actif', 'Suspendu', 'En Formation'] // ATR_STATUT [2]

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
        ageId: new FormControl(null),
        atrStatut: new FormControl(null),
        atrKycStatut: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        perId: new FormControl(null),
        ageId: new FormControl(null, Validators.required),
        atrNomComplet: new FormControl(null, Validators.required),
        atrKycStatut: new FormControl('En cours', Validators.required),
        atrDateAgrement: new FormControl(today),
        atrLimiteMaxTransaction: new FormControl(100000, [
          Validators.required,
          Validators.min(1000),
        ]),
        atrFlottantId: new FormControl(null),
        atrTauxCommission: new FormControl(0.0, [
          Validators.required,
          Validators.min(0),
          Validators.max(100),
        ]),
        atrStatut: new FormControl('Actif', Validators.required),
        atrDeviceSerial: new FormControl(null),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      perId: this.modelData?.perId || 'EXT00',
      ageId: this.modelData?.ageId,
      atrNomComplet: this.modelData?.atrNomComplet,
      atrKycStatut: this.modelData?.atrKycStatut,
      atrDateAgrement: this.modelData?.atrDateAgrement
        ? this.datePipe.transform(this.modelData.atrDateAgrement, 'yyyy-MM-dd')
        : null,
      atrLimiteMaxTransaction: this.modelData?.atrLimiteMaxTransaction,
      atrFlottantId: this.modelData?.atrFlottantId,
      atrTauxCommission: this.modelData?.atrTauxCommission,
      atrStatut: this.modelData?.atrStatut,
      atrDeviceSerial: this.modelData?.atrDeviceSerial,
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

    // Gérer le cas où l'agent est externe (PER_ID = NULL)
    if (formValue.perId === 'EXT00' || !formValue.perId) {
      formValue.perId = null
    }

    if (this.isEditMode) {
      this.activeModal.close(formValue)
    } else {
      formValue.id =
        'RAG' + String(Math.floor(Math.random() * 100)).padStart(3, '0')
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
      return 'La valeur minimale est 1 000 FCFA'
    }
    return ''
  }
}
