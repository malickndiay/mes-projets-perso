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
  selector: 'app-form-transaction-mouvement',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-transaction-mouvement.component.html',
  styleUrls: ['./form-transaction-mouvement.component.scss'],
})
export class FormTransactionMouvementComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  statuts = ['Validée', 'En Attente', 'Annulée', 'Rejetée'] // TRX_STATUT [4]

  typesTrx = [
    { id: 101, nom: 'Dépôt sur Compte Épargne' },
    { id: 102, nom: 'Retrait sur Compte Épargne' },
    { id: 201, nom: 'Remboursement Prêt' },
    { id: 202, nom: 'Décaissement Prêt' },
  ] // Basé sur P.13 [1, 6]

  canaux = [
    { id: 1, nom: 'Guichet Agence' },
    { id: 3, nom: 'Mobile Money' },
    { id: 4, nom: 'Agent Terrain' },
  ] // Basé sur P.14 [7]

  ngOnInit() {
    this.initForm()
    if (this.modelData && (this.isEditMode || this.isSearch)) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        id: new FormControl(null),
        cliId: new FormControl(null),
        trxTypeId: new FormControl(null),
        trxStatut: new FormControl(null),
        trxDateHeureMin: new FormControl(null),
        trxDateHeureMax: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        cliId: new FormControl({ value: null, disabled: true }),
        cptId: new FormControl({ value: null, disabled: true }),
        trxTypeId: new FormControl({ value: null, disabled: true }),
        canId: new FormControl({ value: null, disabled: true }),
        trxMontantBrut: new FormControl({ value: null, disabled: true }),
        trxMontantFrais: new FormControl({ value: null, disabled: true }),
        trxMontantNet: new FormControl({ value: null, disabled: true }),
        trxDateHeure: new FormControl({ value: null, disabled: true }),
        trxStatut: new FormControl(null, Validators.required),
        trxRefExterne: new FormControl({ value: null, disabled: true }),
        trxConformeLbCft: new FormControl({ value: null, disabled: true }),
        ecrComptaId: new FormControl({ value: null, disabled: true }),
        trxMotifRejet: new FormControl(null),
      })

      this.form.get('trxStatut')?.valueChanges.subscribe((statut) => {
        const motifControl = this.form.get('trxMotifRejet')
        if (statut === 'Rejetée' || statut === 'Annulée') {
          motifControl?.setValidators([Validators.required])
        } else {
          motifControl?.clearValidators()
        }
        motifControl?.updateValueAndValidity()
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      cliId: this.modelData?.cliId,
      cptId: this.modelData?.cptId,
      trxTypeId: this.modelData?.trxTypeId,
      canId: this.modelData?.canId,
      trxMontantBrut: this.modelData?.trxMontantBrut,
      trxMontantFrais: this.modelData?.trxMontantFrais,
      trxMontantNet: this.modelData?.trxMontantNet,
      trxDateHeure: this.datePipe.transform(
        this.modelData?.trxDateHeure,
        'yyyy-MM-ddTHH:mm'
      ),
      trxStatut: this.modelData?.trxStatut,
      trxRefExterne: this.modelData?.trxRefExterne,
      trxConformeLbCft: this.modelData?.trxConformeLbCft,
      ecrComptaId: this.modelData?.ecrComptaId,
      trxMotifRejet: this.modelData?.trxMotifRejet,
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
    // Ici, on simule la mise à jour des métadonnées de la transaction (statut/motif)
    this.activeModal.close(formValue)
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
