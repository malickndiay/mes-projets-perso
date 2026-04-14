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
  selector: 'app-form-virement-ordre',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-virement-ordre.component.html',
  styleUrls: ['./form-virement-ordre.component.scss'],
})
export class FormVirementOrdreComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  typesVirement = ['Interne', 'National', 'International']
  statutsVirement = ['En attente', 'Filtré', 'Exécuté', 'Rejeté']

  clients = [
    { id: 'CLI001', nom: 'DIOP Amadou' },
    { id: 'CLI005', nom: 'AgriPro Senegal SARL' },
    { id: 'CLI004', nom: 'ONANA Moussa' },
  ]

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
        cliIdEmetteur: new FormControl(null),
        type: new FormControl(null),
        statut: new FormControl(null),
        dateExecutionPrevue: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        trxId: new FormControl({ value: null, disabled: true }),
        cliIdEmetteur: new FormControl(null, Validators.required),
        montant: new FormControl(null, [
          Validators.required,
          Validators.min(100),
        ]),
        beneficiaireNom: new FormControl(null, Validators.required),
        beneficiaireCompte: new FormControl(null, Validators.required),
        banqueBeneficiaire: new FormControl(null, Validators.required),
        type: new FormControl('National', Validators.required),
        statut: new FormControl('En attente', Validators.required),
        dateExecutionPrevue: new FormControl(today, Validators.required),
        dateExecutionReelle: new FormControl(null),
        controleSanction: new FormControl(false, Validators.required),
        referenceCompensation: new FormControl(null),
        ordreMasseId: new FormControl(null),
      })
    }

    if (!this.isSearch) {
      // Les champs de statut et de contrôle de sanctions ne sont éditables qu'en mode édition pour l'administration/Opérations
      if (!this.isEditMode) {
        this.form.get('statut')?.disable()
        this.form.get('controleSanction')?.disable()
      }
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      trxId: this.modelData?.trxId,
      cliIdEmetteur: this.modelData?.cliIdEmetteur,
      montant: this.modelData?.montant,
      beneficiaireNom: this.modelData?.beneficiaireNom,
      beneficiaireCompte: this.modelData?.beneficiaireCompte,
      banqueBeneficiaire: this.modelData?.banqueBeneficiaire,
      type: this.modelData?.type,
      statut: this.modelData?.statut,
      dateExecutionPrevue: this.datePipe.transform(
        this.modelData?.dateExecutionPrevue,
        'yyyy-MM-dd'
      ),
      dateExecutionReelle: this.modelData?.dateExecutionReelle
        ? this.datePipe.transform(
            this.modelData.dateExecutionReelle,
            'yyyy-MM-ddTHH:mm'
          )
        : null,
      controleSanction: this.modelData?.controleSanction,
      referenceCompensation: this.modelData?.referenceCompensation,
      ordreMasseId: this.modelData?.ordreMasseId,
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
      // En mode édition, on suppose qu'un agent d'opération est en train de traiter ou mettre à jour le statut
      this.activeModal.close(formValue)
    } else {
      // En mode création, on simule l'enregistrement initial par le client/agent
      formValue.id =
        'V' + String(Math.floor(Math.random() * 1000)).padStart(3, '0')
      formValue.trxId =
        'T' + String(Math.floor(Math.random() * 1000)).padStart(3, '0') // Simuler la création de TRX_MOUVEMENT
      formValue.controleSanction = false // Par défaut, le contrôle sera effectué ultérieurement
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
      return 'Le montant doit être supérieur à 100 FCFA'
    }
    return ''
  }
}
