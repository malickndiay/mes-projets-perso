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
  selector: 'app-form-tournee-planification',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-tournee-planification.component.html',
  styleUrls: ['./form-tournee-planification.component.scss'],
})
export class FormTourneePlanificationComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  agentsTerrain = [
    { id: 'RAG001', nom: 'SARR Amadou (Thiès Sud)' },
    { id: 'RAG002', nom: 'Alioune Collecteur (Dakar)' },
    { id: 'RAG003', nom: 'ZAMBO Fatou (Ziguinchor)' },
  ] // Basé sur 12.04 AGENT_TERRAIN_RESEAU

  statutsTournee = ['Planifiée', 'En Cours', 'Terminée', 'Annulée'] // TOU_STATUT

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd')
    const now = this.datePipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')

    if (this.isSearch) {
      this.form = new FormGroup({
        atrId: new FormControl(null),
        touDatePrévueMin: new FormControl(null),
        touStatut: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        atrId: new FormControl(null, Validators.required),
        touDatePrévue: new FormControl(today, Validators.required),
        touStatut: new FormControl('Planifiée', Validators.required),
        touObjectifPrincipal: new FormControl(null, Validators.required),
        touDescriptionItinéraire: new FormControl(null, Validators.required),
        touGeolocalisationDépart: new FormControl(null),
        touMontantDotation: new FormControl(0, [
          Validators.required,
          Validators.min(0),
        ]),
        touDateRemontéeFonds: new FormControl(now, Validators.required),
      })
    }
  }

  editForm() {
    const datePrevue = this.datePipe.transform(
      this.modelData?.touDatePrévue,
      'yyyy-MM-dd'
    )
    const dateRemontee = this.modelData?.touDateRemontéeFonds
      ? this.datePipe.transform(
          this.modelData.touDateRemontéeFonds,
          'yyyy-MM-ddTHH:mm'
        )
      : null

    this.form.patchValue({
      id: this.modelData?.id,
      atrId: this.modelData?.atrId,
      touDatePrévue: datePrevue,
      touStatut: this.modelData?.touStatut,
      touObjectifPrincipal: this.modelData?.touObjectifPrincipal,
      touDescriptionItinéraire: this.modelData?.touDescriptionItinéraire,
      touGeolocalisationDépart: this.modelData?.touGeolocalisationDépart,
      touMontantDotation: this.modelData?.touMontantDotation,
      touDateRemontéeFonds: dateRemontee,
    })

    // Verrouiller les champs d'attribution en mode édition, sauf le statut et la remontée
    if (this.isEditMode) {
      this.form.get('atrId')?.disable()
      this.form.get('touDatePrévue')?.disable()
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
        'T' + String(Math.floor(Math.random() * 100)).padStart(3, '0')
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
      return 'Le montant de dotation ne peut être négatif'
    }
    return ''
  }
}
