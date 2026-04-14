import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {CommonModule} from "@angular/common";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-form-membre-groupe',
  standalone:true,
  imports: [
    CommonModule, ReactiveFormsModule
  ],
  templateUrl: './form-membre-groupe.component.html',
  styleUrl: './form-membre-groupe.component.scss'
})
export class FormMembreGroupeComponent {
  activeModal = inject(NgbActiveModal);

  form!: FormGroup;

  @Input() membreData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  roles = [
    { code: 'PRESIDENT', libelle: 'Président' },
    { code: 'SECRETAIRE', libelle: 'Secrétaire' },
    { code: 'TRESORIER', libelle: 'Trésorier' },
    { code: 'MEMBRE', libelle: 'Membre' }
  ];

  statuts = [
    { code: 'ACTIF', libelle: 'Actif' },
    { code: 'SUSPENDU', libelle: 'Suspendu' },
    { code: 'SORTI', libelle: 'Sorti' }
  ];

  ngOnInit() {
    this.initForm();
    if (this.membreData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      MembreId: new FormControl({ value: null, disabled: true }),
      GroupeId: new FormControl(null, Validators.required),
      CliId: new FormControl(null, Validators.required),
      RoleDansGroupe: new FormControl('MEMBRE', Validators.required),
      DateAdhesion: new FormControl(this.formatDate(new Date()), Validators.required),
      StatutMembre: new FormControl('ACTIF', Validators.required),
      PartSociale: new FormControl(null)
    });
  }

  private editForm() {
    this.form.patchValue({
      MembreId: this.membreData?.MembreId,
      GroupeId: this.membreData?.GroupeId,
      CliId: this.membreData?.CliId,
      RoleDansGroupe: this.membreData?.RoleDansGroupe,
      DateAdhesion: this.formatDate(this.membreData?.DateAdhesion),
      StatutMembre: this.membreData?.StatutMembre,
      PartSociale: this.membreData?.PartSociale
    });
  }

  private formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.getRawValue();
    formValue.DateAdhesion = new Date(formValue.DateAdhesion);
    this.activeModal.close(formValue);
  }

  close() {
    this.activeModal.dismiss('cancel');
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    return '';
  }

}
