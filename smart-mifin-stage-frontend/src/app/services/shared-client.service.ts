import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ClientInfo {
  id: number;
  nom: string;
  prenom?: string;
  telephone: string;
  email?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SharedClientService {
  private clientsSubject = new BehaviorSubject<ClientInfo[]>([]);
  clients$: Observable<ClientInfo[]> = this.clientsSubject.asObservable();

  setClients(clients: ClientInfo[]): void {
    this.clientsSubject.next(clients);
  }

  getClients(): ClientInfo[] {
    return this.clientsSubject.getValue();
  }

  addClient(client: ClientInfo): void {
    const current = this.clientsSubject.getValue();
    this.clientsSubject.next([client, ...current]);
  }
}
