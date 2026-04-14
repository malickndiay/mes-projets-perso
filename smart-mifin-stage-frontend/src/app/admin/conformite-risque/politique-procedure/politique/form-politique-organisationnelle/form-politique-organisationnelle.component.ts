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
  selector: 'app-form-politique-organisationnelle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-politique-organisationnelle.component.html',
  styleUrls: ['./form-politique-organisationnelle.component.scss'],
})
export class FormPolitiqueOrganisationnelleComponent implements OnInit {
  activeModal = inject(NgbActiveModal)
  datePipe = inject(DatePipe)
  form!: FormGroup
  @Input() isSearch: boolean = false
  @Input() modelData: any
  @Input() isEditMode: boolean = false
  @Output() search: EventEmitter<any> = new EventEmitter()
  @Output() submit: EventEmitter<any> = new EventEmitter()

  // Mock des agents responsables (PER_ID)
  agents = [
    { id: 3, nom: 'ZAMBO (Responsable Conformité)' }, // AG003 [4]
    { id: 305, nom: "Diouf (Chef d'Agence)" }, // Simulé
    { id: 401, nom: 'Responsable Risque' }, // Simulé
  ]

  ngOnInit() {
    this.initForm()
    if (this.modelData) {
      this.editForm()
    }
  }

  initForm() {
    const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd')
    const nextYear = this.datePipe.transform(
      new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
      'yyyy-MM-dd'
    )

    if (this.isSearch) {
      this.form = new FormGroup({
        polTitre: new FormControl(null),
        polUtilisateurResponsable: new FormControl(null),
      })
    } else {
      this.form = new FormGroup({
        id: new FormControl({ value: null, disabled: true }),
        polTitre: new FormControl(null, Validators.required),
        polDateApprobation: new FormControl(today, Validators.required),
        polVersion: new FormControl('1.0', Validators.required),
        polProchaineRevue: new FormControl(nextYear, Validators.required),
        polUtilisateurResponsable: new FormControl(null, Validators.required),
        polDocumentRef: new FormControl(null, Validators.required),
        polObligationFormation: new FormControl(false, Validators.required),
      })
    }
  }

  editForm() {
    const dateApprobation =
      this.modelData?.polDateApprobation instanceof Date
        ? this.datePipe.transform(
            this.modelData.polDateApprobation,
            'yyyy-MM-dd'
          )
        : this.modelData?.polDateApprobation
    const dateRevue =
      this.modelData?.polProchaineRevue instanceof Date
        ? this.datePipe.transform(
            this.modelData.polProchaineRevue,
            'yyyy-MM-dd'
          )
        : this.modelData?.polProchaineRevue

    this.form.patchValue({
      id: this.modelData?.id,
      polTitre: this.modelData?.polTitre,
      polDateApprobation: dateApprobation,
      polVersion: this.modelData?.polVersion,
      polProchaineRevue: dateRevue,
      polUtilisateurResponsable: this.modelData?.polUtilisateurResponsable,
      polDocumentRef: this.modelData?.polDocumentRef,
      polObligationFormation: this.modelData?.polObligationFormation,
    })

    // En mode édition (revue), on peut mettre à jour la version et la prochaine revue
    this.form.get('polTitre')?.disable()
  }

  save() {
    if (this.form.invalid && !this.isSearch) {
      Object.keys(this.form.controls).forEach((key) => {
        this.form.get(key)?.markAsTouched()
      })
      return
    }
    const formValue = this.form.getRawValue()

    if (this.isEditMode) {
      // Simuler l'incrémentation de version si le titre est édité (mais ici le titre est désactivé)
      console.log(
        `Politique ${this.modelData?.id} mise à jour. Nouvelle version: ${formValue.polVersion}`
      )
    } else {
      formValue.id =
        'P' + String(Math.floor(Math.random() * 100)).padStart(3, '0')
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
}
