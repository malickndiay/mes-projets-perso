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
  selector: 'app-form-liste-clients-sanctionnes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-liste-clients.component.html',
  styleUrls: ['./form-liste-clients.component.scss'],
})
export class FormListeClientsSanctionnesComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  listesSanction = [
    { id: 1, nom: 'Liste ONU' }, // LIS_SAN_ID 1 [3]
    { id: 2, nom: 'Liste Nationale PEP' },
    { id: 3, nom: 'Liste OFAC (US)' },
  ] // Basé sur P.31 LISTES_SANCTIONS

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
        cliId: new FormControl(null),
        lisSanId: new FormControl(null),
        lcsStatutGel: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        cliId: new FormControl({ value: null, disabled: true }),
        lisSanId: new FormControl({ value: null, disabled: true }),
        lcsDateHit: new FormControl({ value: now, disabled: true }),

        // Champs de gestion
        lcsStatutGel: new FormControl(false, Validators.required),
        lcsJustificationBlocage: new FormControl(null, Validators.required),
        dcoId: new FormControl(null),
        lcsDateLevee: new FormControl(null),
      })
    }
  }

  editForm() {
    const dateHit =
      this.modelData?.lcsDateHit instanceof Date
        ? this.datePipe.transform(this.modelData.lcsDateHit, 'yyyy-MM-ddTHH:mm')
        : this.modelData?.lcsDateHit
    const dateLevee =
      this.modelData?.lcsDateLevee instanceof Date
        ? this.datePipe.transform(
            this.modelData.lcsDateLevee,
            'yyyy-MM-ddTHH:mm'
          )
        : null

    this.form.patchValue({
      id: this.modelData?.id,
      cliId: this.modelData?.cliId,
      lisSanId: this.modelData?.lisSanId,
      lcsDateHit: dateHit,
      lcsStatutGel: this.modelData?.lcsStatutGel,
      lcsJustificationBlocage: this.modelData?.lcsJustificationBlocage,
      dcoId: this.modelData?.dcoId,
      lcsDateLevee: dateLevee,
    })

    // Si la sanction est déjà levée, désactiver le formulaire pour la rendre historique
    if (this.modelData?.lcsDateLevee) {
      this.form.disable()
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

    // Logique pour mettre à jour la date de levée si elle est renseignée
    if (formValue.lcsDateLevee && !this.modelData?.lcsDateLevee) {
      console.log(
        `Enregistrement de la levée de sanction pour LCS_ID ${this.modelData.id}`
      )
    }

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

  getNomListe(id: number): string {
    const liste = this.listesSanction.find((l) => l.id === id)
    return liste ? liste.nom : 'Liste Inconnue'
  }
}
