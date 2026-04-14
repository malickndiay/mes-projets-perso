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
  selector: 'app-form-produit-dat',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-produit-dat.component.html',
  styleUrl: './form-produit-dat.component.scss',
})
export class FormProduitDatComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  statutsProduit = [
    { code: 'Actif', libelle: 'Actif' },
    { code: 'Inactif', libelle: 'Inactif' },
    { code: 'En Révision', libelle: 'En Révision' },
  ]

  typesRenouvellement = [
    {
      code: 'Automatique (Capital et Intérêts)',
      libelle: 'Automatique (Capital et Intérêts)',
    },
    {
      code: 'Automatique (Capital seulement)',
      libelle: 'Automatique (Capital seulement)',
    },
    { code: 'Manuel', libelle: 'Manuel (Arrêt)' },
  ]

  produitsBase = [
    { id: 'P004', code: 'DAT-6M', nom: 'DAT 6 Mois (Type 4)' },
    { id: 'P008', code: 'DAT-ANNUEL', nom: 'DAT Annuel (Type 4)' },
    { id: 'P011', code: 'DAT-3A', nom: 'DAT Long Terme 3 ans (Type 4)' },
  ]

  fraisRetrait = [
    { id: 13, nom: 'Frais de Retrait Anticipé' }, // TFC_ID = 13 [2]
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
        prdId: new FormControl(null),
        nomProduit: new FormControl(null),
        statut: new FormControl(null),
        tauxSpecial: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        prdId: new FormControl(null, Validators.required),
        statut: new FormControl('En Révision', Validators.required),
        dureeMinJours: new FormControl(180, [
          Validators.required,
          Validators.min(1),
        ]),
        dureeMaxJours: new FormControl(180, [
          Validators.required,
          Validators.min(1),
        ]),
        tauxSpecial: new FormControl(5.0, [
          Validators.required,
          Validators.min(0.1),
          Validators.max(25),
        ]),
        conditionsRetraitAnticipe: new FormControl(null, [
          Validators.required,
          Validators.maxLength(500),
        ]),
        fraisRetraitId: new FormControl(13, Validators.required),
        typeRenouvellement: new FormControl(
          'Automatique (Capital seulement)',
          Validators.required
        ),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      prdId: this.modelData?.prdId,
      statut: this.modelData?.statut,
      dureeMinJours: this.modelData?.dureeMinJours,
      dureeMaxJours: this.modelData?.dureeMaxJours,
      tauxSpecial: this.modelData?.tauxSpecial,
      conditionsRetraitAnticipe: this.modelData?.conditionsRetraitAnticipe,
      fraisRetraitId: this.modelData?.fraisRetraitId,
      typeRenouvellement: this.modelData?.typeRenouvellement,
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

    // Assurer que PRD_ID n'est pas l'ID du DAT, mais l'ID du PRODUIT_BASE (FK)
    if (!formValue.prdId) {
      // Gérer l'erreur si prdId est manquant, bien que le validateur required doive le faire
      return
    }

    if (this.isEditMode) {
      this.activeModal.close(formValue)
    } else {
      formValue.id =
        'DAT' + String(Math.floor(Math.random() * 100)).padStart(2, '0')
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
      return 'La valeur minimum est 1 jour (ou 0.1% pour taux)'
    }
    if (field?.hasError('max')) {
      return 'La valeur maximale est 25%'
    }
    return ''
  }
}
