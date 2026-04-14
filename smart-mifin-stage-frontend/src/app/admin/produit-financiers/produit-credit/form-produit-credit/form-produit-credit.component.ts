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
  selector: 'app-form-produit-credit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-produit-credit.component.html',
  styleUrl: './form-produit-credit.component.scss',
})
export class FormProduitCreditComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() productData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  statutsProduit = [
    { code: 'Actif', libelle: 'Actif' },
    { code: 'Inactif', libelle: 'Inactif' },
    { code: 'En Révision', libelle: 'En Révision' },
  ]

  typesAmortissement = [
    'Amortissement constant',
    'Annuités constantes',
    'In Fine',
    'Saisonnier',
  ]

  periodesRemboursement = [
    'Mensuelle',
    'Hebdomadaire',
    'Bi-mensuelle',
    'Trimestrielle',
    'Saisonnier',
    'In Fine',
  ]

  ngOnInit() {
    this.initForm()
    if (this.productData && this.isEditMode) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        id: new FormControl(null),
        codeProduit: new FormControl(null),
        nomProduit: new FormControl(null),
        statut: new FormControl(null),
        periodiciteRemboursement: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        codeProduit: new FormControl(null, [
          Validators.required,
          Validators.maxLength(10),
        ]),
        nomProduit: new FormControl(null, Validators.required),
        statut: new FormControl('En Révision', Validators.required),
        montantMin: new FormControl(0, [
          Validators.required,
          Validators.min(0),
        ]),
        montantMax: new FormControl(null, [
          Validators.required,
          Validators.min(1),
        ]),
        plafondReglementaireMax: new FormControl(null, Validators.min(1)),
        dureeMinMois: new FormControl(1, [
          Validators.required,
          Validators.min(1),
        ]),
        dureeMaxMois: new FormControl(36, [
          Validators.required,
          Validators.min(1),
        ]),
        tauxAnnuel: new FormControl(12.0, [
          Validators.required,
          Validators.min(0.1),
          Validators.max(100),
        ]),
        periodiciteRemboursement: new FormControl(
          'Mensuelle',
          Validators.required
        ),
        typeAmortissement: new FormControl(
          'Annuités constantes',
          Validators.required
        ),
        verificationUsure: new FormControl(true, Validators.required),
        assuranceObligatoire: new FormControl(true, Validators.required),
        consultationBicReq: new FormControl(true, Validators.required),
        garantieMinimale: new FormControl(
          'Caution Solidaire',
          Validators.required
        ),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.productData?.id,
      codeProduit: this.productData?.codeProduit,
      nomProduit: this.productData?.nomProduit,
      statut: this.productData?.statut,
      montantMin: this.productData?.montantMin,
      montantMax: this.productData?.montantMax,
      plafondReglementaireMax: this.productData?.plafondReglementaireMax,
      dureeMinMois: this.productData?.dureeMinMois,
      dureeMaxMois: this.productData?.dureeMaxMois,
      tauxAnnuel: this.productData?.tauxAnnuel,
      periodiciteRemboursement: this.productData?.periodiciteRemboursement,
      typeAmortissement: this.productData?.typeAmortissement,
      verificationUsure: this.productData?.verificationUsure,
      assuranceObligatoire: this.productData?.assuranceObligatoire,
      consultationBicReq: this.productData?.consultationBicReq,
      garantieMinimale: this.productData?.garantieMinimale,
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
      formValue.id =
        'CRD' + String(Math.floor(Math.random() * 100)).padStart(2, '0')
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
      return 'La longueur maximale est dépassée'
    }
    if (field?.hasError('min')) {
      return 'La valeur minimum est invalide'
    }
    if (field?.hasError('max')) {
      return 'La valeur maximale est 100%'
    }
    return ''
  }
}
