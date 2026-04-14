import {Component, EventEmitter, inject, Input, Output, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {SharedClientService, ClientInfo} from '@/app/services/shared-client.service';

@Component({
  selector: 'app-form-historique-communication',
  standalone:true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-historique-communication.component.html',
  styleUrl: './form-historique-communication.component.scss'
})
export class FormHistoriqueCommunicationComponent implements OnInit {
  activeModal = inject(NgbActiveModal);
  private readonly sharedClientService = inject(SharedClientService);

  form!: FormGroup;
  clients: ClientInfo[] = [];

  @Input() communicationData: any;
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
    if (this.communicationData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      id: new FormControl(null),
      reclamationId: new FormControl(this.communicationData?.reclamationId || null),
      cliId: new FormControl(this.communicationData?.cliId || null, Validators.required),
      date: new FormControl(this.formatDateTime(new Date()), Validators.required),
      canal: new FormControl(null, Validators.required),
      objet: new FormControl(null, Validators.required),
      contenu: new FormControl(null, Validators.required),
      type: new FormControl('SUIVI_RECLAMATION', Validators.required),
      statutEnvoi: new FormControl('ENVOYE', Validators.required)
    });
  }

  private editForm() {
    this.form.patchValue({
      id: this.communicationData?.id,
      reclamationId: this.communicationData?.reclamationId,
      cliId: this.communicationData?.cliId,
      date: this.communicationData?.date ? this.formatDateTime(new Date(this.communicationData.date)) : '',
      canal: this.communicationData?.canal,
      objet: this.communicationData?.objet,
      contenu: this.communicationData?.contenu,
      type: this.communicationData?.type,
      statutEnvoi: this.communicationData?.statutEnvoi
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

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.value;
    formValue.date = new Date(formValue.date);
    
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
