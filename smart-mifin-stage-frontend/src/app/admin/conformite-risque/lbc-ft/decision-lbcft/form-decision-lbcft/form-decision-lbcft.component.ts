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
  selector: 'app-form-decision-lbcft',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-decision-lbcft.component.html',
  styleUrls: ['./form-decision-lbcft.component.scss'],
})
export class FormDecisionLBCFTComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false // Mode consultation par défaut
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  actionsLBCFT = [
    'Clôture sans suite',
    'Refus transaction',
    'Vigilance Renforcée',
    'Déclaration de Soupçon (DS)',
    "Gel d'Avoirs",
  ] // Basé sur DEC_LBC_ACTION [2]

  statutsConservation = ['Archivé', 'Purge planifiée'] // DEC_LBC_STATUT_CONSERVATION [3]

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    if (this.isSearch) {
      this.form = new FormGroup({
        alrId: new FormControl(null),
        decLbcAction: new FormControl(null),
        decLbcDeclarationDS: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        alrId: new FormControl({ value: null, disabled: true }),
        decLbcDate: new FormControl({ value: null, disabled: true }),
        decLbcAction: new FormControl({
          value: null,
          disabled: !this.isEditMode,
        }),
        decLbcJustification: new FormControl({
          value: null,
          disabled: !this.isEditMode,
        }),
        decLbcDeclarationDS: new FormControl({
          value: null,
          disabled: !this.isEditMode,
        }),
        decLbcRefDS: new FormControl({
          value: null,
          disabled: !this.isEditMode,
        }),
        decLbcStatutConservation: new FormControl({
          value: null,
          disabled: !this.isEditMode,
        }),
      })
    }
  }

  editForm() {
    const dateDecision =
      this.modelData?.decLbcDate instanceof Date
        ? this.datePipe.transform(this.modelData.decLbcDate, 'yyyy-MM-ddTHH:mm')
        : this.modelData?.decLbcDate

    this.form.patchValue({
      id: this.modelData?.id,
      alrId: this.modelData?.alrId,
      decLbcDate: dateDecision,
      decLbcAction: this.modelData?.decLbcAction,
      decLbcJustification: this.modelData?.decLbcJustification,
      decLbcDeclarationDS: this.modelData?.decLbcDeclarationDS,
      decLbcRefDS: this.modelData?.decLbcRefDS,
      decLbcStatutConservation: this.modelData?.decLbcStatutConservation,
    })
  }

  save() {
    // En mode Consultation/Historique, le bouton Save sert juste à fermer ou relancer une revue
    this.activeModal.close(true)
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

  getStatutConservationLabel(statut: string): string {
    return statut === 'Archivé'
      ? 'Archivé (Conservation légale > 10 ans)'
      : 'Purge planifiée (Date de destruction définie)'
  }
}
