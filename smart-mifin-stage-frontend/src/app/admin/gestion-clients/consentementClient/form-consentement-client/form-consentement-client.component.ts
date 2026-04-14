import { Component, EventEmitter, inject, Input, Output, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { SharedClientService, ClientInfo } from '@/app/services/shared-client.service';

@Component({
  selector: 'app-form-consentement-client',
  standalone:true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-consentement-client.component.html',
  styleUrl: './form-consentement-client.component.scss'
})
export class FormConsentementClientComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  private readonly sharedClientService = inject(SharedClientService);

  form!: FormGroup;
  clients: ClientInfo[] = [];

  @Input() consentementData: any;
  @Input() isEditMode = false;
  @Output() submit: EventEmitter<any> = new EventEmitter();

  ngOnInit(): void {
    this.clients = this.sharedClientService.getClients();
    if (this.clients.length === 0) {
      this.clients = [
        { id: 1, nom: 'DIOP', prenom: 'Amadou', telephone: '+221 77 123 45 67' },
        { id: 2, nom: 'NDIAYE', prenom: 'Fatou', telephone: '+221 78 345 67 89' },
        { id: 3, nom: 'SARR', prenom: 'Moussa', telephone: '+221 77 456 78 90' }
      ];
    }
    this.initForm();
    if (this.consentementData && this.isEditMode) {
      this.editForm();
    }
  }

  types = [
    { code: 'BIC_CONSULTATION', libelle: 'BIC Consultation' },
    { code: 'BIC_ALIMENTATION', libelle: 'BIC Alimentation' },
    { code: 'MARKETING', libelle: 'Marketing' },
    { code: 'TRAITEMENT_DONNEES_SENSIBLES', libelle: 'Traitement données sensibles' }
  ];

  sources = [
    { code: 'WEB', libelle: 'Web' },
    { code: 'MOBILE', libelle: 'Mobile' },
    { code: 'AGENCE', libelle: 'Agence' },
    { code: 'TELEPHONE', libelle: 'Téléphone' },
    { code: 'EMAIL', libelle: 'Email' }
  ];

  private initForm() {
    this.form = new FormGroup({
      id: new FormControl(null),
      cliId: new FormControl(null, Validators.required),
      type: new FormControl('MARKETING', Validators.required),
      statut: new FormControl(true),
      dateObtention: new FormControl(this.formatDateTime(new Date()), Validators.required),
      source: new FormControl('AGENCE', Validators.required),
      conformeLoi: new FormControl(true),
      consentementVerifie: new FormControl(false)
    });
  }

  private editForm() {
    this.form.patchValue({
      id: this.consentementData?.id,
      cliId: this.consentementData?.cliId,
      type: this.consentementData?.type,
      statut: this.consentementData?.statut,
      dateObtention: this.consentementData?.dateObtention ? this.formatDateTime(new Date(this.consentementData.dateObtention)) : '',
      source: this.consentementData?.source,
      conformeLoi: this.consentementData?.conformeLoi,
      consentementVerifie: this.consentementData?.consentementVerifie
    });
  }

  private formatDateTime(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  onStatutChange() {
    const statut = this.form.get('statut')?.value;
    if (!statut) {
      this.form.get('dateRevocation')?.setValue(this.formatDateTime(new Date()));
    } else {
      this.form.get('dateRevocation')?.setValue(null);
    }
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.value;
    formValue.dateObtention = new Date(formValue.dateObtention);
    if (formValue.dateRevocation) {
      formValue.dateRevocation = new Date(formValue.dateRevocation);
    }
    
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
