import {Component, EventEmitter, inject, Input, Output, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule, AsyncPipe} from "@angular/common";
import { SharedClientService, ClientInfo } from '@/app/services/shared-client.service';

@Component({
  selector: 'app-form-reclamation-client',
  standalone:true,
  imports: [CommonModule, ReactiveFormsModule, AsyncPipe],
  templateUrl: './form-reclamation-client.component.html',
  styleUrl: './form-reclamation-client.component.scss'
})
export class FormReclamationClientComponent implements OnInit {

  activeModal = inject(NgbActiveModal);
  private readonly sharedClientService = inject(SharedClientService);

  form!: FormGroup;
  clients: ClientInfo[] = [];

  @Input() reclamationData: any;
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
    if (this.reclamationData && this.isEditMode) {
      this.editForm();
    }
  }

  private initForm() {
    this.form = new FormGroup({
      id: new FormControl(null),
      cliId: new FormControl(null, Validators.required),
      numeroReference: new FormControl(this.generateReference()),
      dateSoumission: new FormControl(this.formatDateTime(new Date()), Validators.required),
      canal: new FormControl(null, Validators.required),
      type: new FormControl(null, Validators.required),
      description: new FormControl(null, Validators.required),
      statut: new FormControl('OUVERTE', Validators.required),
      priorite: new FormControl('MOYENNE', Validators.required),
      agentResponsableId: new FormControl(null),
      delaiResolution: new FormControl(null, Validators.required)
    });
  }

  private editForm() {
    this.form.patchValue({
      id: this.reclamationData?.id,
      cliId: this.reclamationData?.cliId,
      numeroReference: this.reclamationData?.numeroReference,
      dateSoumission: this.reclamationData?.dateSoumission ? this.formatDateTime(new Date(this.reclamationData.dateSoumission)) : '',
      canal: this.reclamationData?.canal,
      type: this.reclamationData?.type,
      description: this.reclamationData?.description,
      statut: this.reclamationData?.statut,
      priorite: this.reclamationData?.priorite,
      agentResponsableId: this.reclamationData?.agentResponsableId,
      delaiResolution: this.reclamationData?.delaiResolution ? this.formatDate(new Date(this.reclamationData.delaiResolution)) : ''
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

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private generateReference(): string {
    const prefix = 'RCM';
    const timestamp = new Date().getTime().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}${timestamp}${random}`;
  }

  save() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.form.value;
    formValue.dateSoumission = new Date(formValue.dateSoumission);
    formValue.delaiResolution = formValue.delaiResolution ? new Date(formValue.delaiResolution) : null;
    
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
