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
  selector: 'app-form-mouvement-caisse-journee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-mouvement-caisse-journee.component.html',
  styleUrls: ['./form-mouvement-caisse-journee.component.scss'],
})
export class FormMouvementCaisseJourneeComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false // Utilisé pour consultation/édition (double validation)
  @Input() defaultType: 'Approvisionnement' | 'Délestage' = 'Approvisionnement'
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  caisses = [
    {
      id: 1,
      nom: 'Caisse Principale 1',
      agence: 'Siège Central',
      caissierId: 501,
    },
    {
      id: 2,
      nom: 'Guichet Mobile X',
      agence: 'Agence Rurale Nord',
      caissierId: 502,
    },
  ]

  utilisateurs = [
    { id: 501, nom: 'Agent SOW (Caissier)' },
    { id: 502, nom: 'Agent NDIAYE (Caissier)' },
    { id: 503, nom: 'Agent MBENGUE (Superviseur)' },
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
        id: new FormControl(null),
        caiId: new FormControl(null),
        mcjType: new FormControl(null),
        mcjDateHeureMin: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        caiId: new FormControl(null, Validators.required),
        mcjType: new FormControl({ value: this.defaultType, disabled: true }),
        mcjMontant: new FormControl(null, [
          Validators.required,
          Validators.min(100),
        ]),
        mcjDestinationSource: new FormControl(null, Validators.required),
        mcjUtilisateurResponsable: new FormControl(null, Validators.required),
        mcjDateHeure: new FormControl(now, Validators.required),
        ecrComptaId: new FormControl({ value: null, disabled: true }),
      })
    }
  }

  editForm() {
    this.form.patchValue({
      id: this.modelData?.id,
      caiId: this.modelData?.caiId,
      mcjType: this.modelData?.mcjType,
      mcjMontant: this.modelData?.mcjMontant,
      mcjDestinationSource: this.modelData?.mcjDestinationSource,
      mcjUtilisateurResponsable: this.modelData?.mcjUtilisateurResponsable,
      mcjDateHeure: this.modelData?.mcjDateHeure
        ? this.datePipe.transform(
            this.modelData.mcjDateHeure,
            'yyyy-MM-ddTHH:mm'
          )
        : null,
      ecrComptaId: this.modelData?.ecrComptaId,
    })

    // En mode consultation, on désactive tous les champs (sauf si l'on voulait permettre une validation post-enregistrement)
    this.form.disable()
  }

  save() {
    if (this.isEditMode) {
      // Si c'est juste de la consultation, on ferme sans action
      this.activeModal.dismiss('consultation')
      return
    }

    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach((key) => {
        this.form.get(key)?.markAsTouched()
      })
      return
    }
    const formValue = this.form.getRawValue()

    // Simulation des FK pour le mock
    formValue.id =
      'MJ' + String(Math.floor(Math.random() * 1000)).padStart(3, '0')
    formValue.ecrComptaId =
      'EC' + String(Math.floor(Math.random() * 1000)).padStart(3, '0')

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
    if (field?.hasError('min')) {
      return 'Le montant doit être supérieur ou égal à 100 FCFA'
    }
    return ''
  }
}
