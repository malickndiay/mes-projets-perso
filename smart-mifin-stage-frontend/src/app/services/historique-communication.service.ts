import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment/environment';

export type CanalCommunication = 'SMS' | 'EMAIL' | 'PUSH_NOTIFICATION' | 'APPEL_AUTOMATISE' | 'APPEL_MANUEL' | 'VISITE_TERRAIN' | 'WHATSAPP' | 'COURRIER';
export type TypeCommunication = 'RAPPEL_ECHEANCE' | 'NOTIFICATION_DEPOT' | 'NOTIFICATION_RETRAIT' | 'CAMPAGNE_MARKETING' | 'ALERTE_SECURITE' | 'INFORMATION_PRODUIT' | 'SUIVI_RECLAMATION' | 'AUTRE';
export type StatutCommunication = 'ENVOYE' | 'ECHEC' | 'EN_ATTENTE';

export interface HistoriqueCommunication {
  id?: number;
  cliId: number | string;
  date?: Date | string;
  canal?: CanalCommunication;
  objet?: string;
  contenu?: string;
  type?: TypeCommunication;
  statutEnvoi?: StatutCommunication;
  erreurDetail?: string;
  agentId?: number;
  userId?: number;
  geolocalisation?: string;
  dossierLieId?: string;
  cout?: number;
  fournisseur?: string;
}

export interface ApiResponse<T> {
  payload?: T;
  message?: string;
  status?: string;
}

export interface PageResponse<T> {
  payload: T[];
  metadata: {
    number: number;
    totalElements: number;
    size: number;
    totalPages: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class HistoriqueCommunicationService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/historiques-communication`;

  create(communication: HistoriqueCommunication): Observable<ApiResponse<HistoriqueCommunication>> {
    return this.http.post<ApiResponse<HistoriqueCommunication>>(this.apiUrl, communication);
  }

  update(communication: HistoriqueCommunication): Observable<ApiResponse<HistoriqueCommunication>> {
    return this.http.put<ApiResponse<HistoriqueCommunication>>(`${this.apiUrl}/${communication.id}`, communication);
  }

  read(id: number): Observable<ApiResponse<HistoriqueCommunication>> {
    return this.http.get<ApiResponse<HistoriqueCommunication>>(`${this.apiUrl}/${id}`);
  }

  readAll(params: { [key: string]: string } = {}, page = 0, size = 100): Observable<PageResponse<HistoriqueCommunication>> {
    let httpParams = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    Object.keys(params).forEach(key => {
      if (params[key]) {
        httpParams = httpParams.set(key, params[key]);
      }
    });
    
    return this.http.get<PageResponse<HistoriqueCommunication>>(this.apiUrl, { params: httpParams });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getByClientId(clientId: string | number): Observable<ApiResponse<HistoriqueCommunication[]>> {
    return this.http.get<ApiResponse<HistoriqueCommunication[]>>(`${this.apiUrl}/by-client?cliId=${clientId}`);
  }
}
