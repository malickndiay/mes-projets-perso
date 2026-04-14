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
  selector: 'app-form-suivi-visite-terrain',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-suivi-visite-terrain.component.html',
  styleUrls: ['./form-suivi-visite-terrain.component.scss'],
})
export class FormSuiviVisiteTerrainComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  agentsTerrain = [
    { id: 'RAG001', nom: 'SARR Amadou' },
    { id: 'RAG002', nom: 'Alioune Collecteur' },
  ] // Basé sur 12.04 ATR_ID

  clients = [
    { id: 'CLI001', nom: 'DIOP (Physique)' },
    { id: 'CLI003', nom: 'BITEGHE (Physique)' },
    { id: 'CLI010', nom: 'SYLLA (Physique)' },
  ] // Basé sur 1.01 CLI_ID

  tournees = [
    { id: 'T001', objectif: 'Recouvrement PME' },
    { id: 'T002', objectif: 'Collecte Épargne' },
  ] // Basé sur 12.05 TOU_ID

  typesVisite: any['visType'][] = [
    'Prospection',
    'Évaluation Crédit',
    'Recouvrement',
    'KYC/Rafraîchissement',
    'Transaction',
  ] // VIS_TYPE [1, 2]

  statutsSynchro = ['Synchronisé', 'En attente de synchronisation (offline)'] // VIS_STATUT_SYNCHRO [2]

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
        atrId: new FormControl(null),
        visType: new FormControl(null),
        visStatutSynchro: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        atrId: new FormControl(null, Validators.required),
        cliId: new FormControl(null),
        touId: new FormControl(null),
        visDateHeureReelle: new FormControl(now, Validators.required),
        visType: new FormControl(null, Validators.required),
        visRapportTexte: new FormControl(null, Validators.required),
        visGeolocalisationReelle: new FormControl(null, Validators.required),
        visStatutSynchro: new FormControl('Synchronisé', Validators.required), // Par défaut lors de la saisie manuelle
        trxId: new FormControl(null),
      })
    }
  }

  editForm() {
    const dateReelle =
      this.modelData?.visDateHeureReelle instanceof Date
        ? this.datePipe.transform(
            this.modelData.visDateHeureReelle,
            'yyyy-MM-ddTHH:mm'
          )
        : this.modelData?.visDateHeureReelle

    this.form.patchValue({
      id: this.modelData?.id,
      atrId: this.modelData?.atrId,
      cliId: this.modelData?.cliId,
      touId: this.modelData?.touId,
      visDateHeureReelle: dateReelle,
      visType: this.modelData?.visType,
      visRapportTexte: this.modelData?.visRapportTexte,
      visGeolocalisationReelle: this.modelData?.visGeolocalisationReelle,
      visStatutSynchro: this.modelData?.visStatutSynchro,
      trxId: this.modelData?.trxId,
    })

    // En mode édition, la plupart des données brutes de la visite (temps, GPS) sont souvent verrouillées
    if (this.isEditMode) {
      this.form.get('atrId')?.disable()
      this.form.get('visDateHeureReelle')?.disable()
      this.form.get('visGeolocalisationReelle')?.disable()
    }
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
        'V' + String(Math.floor(Math.random() * 100)).padStart(3, '0')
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
