import { CommonModule } from '@angular/common'
import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core'
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'app-form-produit',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './form-produit.component.html',
  styleUrl: './form-produit.component.scss',
})
export class FormProduitComponent implements OnInit {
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

  typesInterets = [
    { code: 'Taux fixe', libelle: 'Taux Fixe' },
    { code: 'Taux variable', libelle: 'Taux Variable' },
    { code: 'Taux progressif', libelle: 'Taux Progressif' },
  ]

  periodes = [
    { code: 'Mensuelle', libelle: 'Mensuelle' },
    { code: 'Trimestrielle', libelle: 'Trimestrielle' },
    { code: 'Semestrielle', libelle: 'Semestrielle' },
    { code: 'Annuelle', libelle: 'Annuelle' },
  ]

  supports = [
    { code: 'Livret', libelle: 'Livret Physique' },
    { code: 'Carte', libelle: 'Carte Bancaire/Virtuelle' },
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
        typeInterets: new FormControl(null),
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
        soldeOuvertureMin: new FormControl(0, Validators.min(0)),
        soldeMinRemunere: new FormControl(0, Validators.min(0)),
        plafondDepotMax: new FormControl(null, Validators.min(0)),
        tauxAnnuel: new FormControl(null, [
          Validators.required,
          Validators.min(0.1),
          Validators.max(25),
        ]),
        typeInterets: new FormControl('Taux fixe', Validators.required),
        periodeCapitalisation: new FormControl('Annuelle', Validators.required),
        supportPhysique: new FormControl('Livret', Validators.required),
        epargneForceeRequise: new FormControl(false, Validators.required),
        gestionOppositions: new FormControl(true, Validators.required),
        fiscaliteApplicable: new FormControl(false, Validators.required),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.productData?.id,
      codeProduit: this.productData?.codeProduit,
      nomProduit: this.productData?.nomProduit,
      statut: this.productData?.statut,
      soldeOuvertureMin: this.productData?.soldeOuvertureMin,
      soldeMinRemunere: this.productData?.soldeMinRemunere,
      plafondDepotMax: this.productData?.plafondDepotMax,
      tauxAnnuel: this.productData?.tauxAnnuel,
      typeInterets: this.productData?.typeInterets,
      periodeCapitalisation: this.productData?.periodeCapitalisation,
      supportPhysique: this.productData?.supportPhysique,
      epargneForceeRequise: this.productData?.epargneForceeRequise,
      gestionOppositions: this.productData?.gestionOppositions,
      fiscaliteApplicable: this.productData?.fiscaliteApplicable,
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
        'EPG' + String(Math.floor(Math.random() * 100)).padStart(2, '0')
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
      return 'La valeur minimum est 0'
    }
    if (field?.hasError('max')) {
      return 'La valeur maximale est 25%'
    }
    return ''
  }
}
