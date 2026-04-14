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
  selector: 'app-form-coffre-agence',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-coffre-agence.component.html',
  styleUrls: ['./form-coffre-agence.component.scss'],
})
export class FormCoffreAgenceComponent implements OnInit {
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

  comptesGL = [
    { id: 511000, nom: '511000 - Caisse/Coffre' },
    { id: 512000, nom: '512000 - Banque Opérationnelle' },
  ] // Basé sur P.20 PLAN_COMPTABLE

  employesCles = [
    { id: 'AG001', nom: 'SARR (Agent de Crédit)' },
    { id: 'AG002', nom: "DIOP (Chef d'Agence)" },
    { id: 'AG003', nom: 'ZAMBO (Resp. Conformité)' },
  ]

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    const now = this.datePipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')

    if (this.isSearch) {
      this.form = new FormGroup({
        ageId: new FormControl(null),
        cofSoldeActuelMin: new FormControl(null),
        cofStatutVerrouillage: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        ageId: new FormControl(null, Validators.required),
        cofCapaciteMax: new FormControl(null, [
          Validators.required,
          Validators.min(100000),
        ]),
        cofSoldeActuel: new FormControl(0, [
          Validators.required,
          Validators.min(0),
        ]), // Le solde est mis à jour par 4.03
        cofDateDernierInventaire: new FormControl(now, Validators.required),
        cofCompteComptable: new FormControl(511000, Validators.required),
        cofDoubleCleId: new FormControl(null, Validators.required),
        cofStatutVerrouillage: new FormControl(true, Validators.required),
      })

      // En mode édition, l'agence de rattachement et le compte comptable sont généralement verrouillés
      if (this.isEditMode) {
        this.form.get('ageId')?.disable()
        this.form.get('cofCompteComptable')?.disable()
      }
    }
  }

  editForm() {
    const lastInventoryDate =
      this.modelData?.cofDateDernierInventaire instanceof Date
        ? this.datePipe.transform(
            this.modelData.cofDateDernierInventaire,
            'yyyy-MM-ddTHH:mm'
          )
        : this.modelData?.cofDateDernierInventaire

    this.form.patchValue({
      id: this.modelData?.id,
      ageId: this.modelData?.ageId,
      cofCapaciteMax: this.modelData?.cofCapaciteMax,
      cofSoldeActuel: this.modelData?.cofSoldeActuel,
      cofDateDernierInventaire: lastInventoryDate,
      cofCompteComptable: this.modelData?.cofCompteComptable,
      cofDoubleCleId: this.modelData?.cofDoubleCleId,
      cofStatutVerrouillage: this.modelData?.cofStatutVerrouillage,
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
      // En théorie, un coffre est créé automatiquement avec l'agence 12.01.
      formValue.id = Math.floor(Math.random() * 10) + 3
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
      return 'La valeur minimale est 100 000 FCFA'
    }
    return ''
  }
}
