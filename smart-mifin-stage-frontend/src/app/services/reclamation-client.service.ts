import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment/environment';

export interface ReclamationClient {
  id?: number;
  cliId?: number | string;
  numeroReference?: string;
  dateSoumission?: Date | string;
  canal?: string;
  type?: string;
  description: string;
  statut: string;
  priorite: string;
  agentResponsableId?: number;
  delaiResolution?: Date | string;
  dateResolution?: Date | string;
  resolutionDetail?: string;
  compensationAccordee?: string;
  clientNom?: string;
  clientEmail?: string;
  clientTelephone?: string;
  agentId?: number;
  userId?: number;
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
export class ReclamationClientService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/reclamations-client`;

  create(reclamation: ReclamationClient): Observable<ApiResponse<ReclamationClient>> {
    return this.http.post<ApiResponse<ReclamationClient>>(this.apiUrl, reclamation);
  }

  update(reclamation: ReclamationClient): Observable<ApiResponse<ReclamationClient>> {
    return this.http.put<ApiResponse<ReclamationClient>>(`${this.apiUrl}/${reclamation.id}`, reclamation);
  }

  read(id: number): Observable<ApiResponse<ReclamationClient>> {
    return this.http.get<ApiResponse<ReclamationClient>>(`${this.apiUrl}/${id}`);
  }

  readAll(params: { [key: string]: string } = {}, page = 0, size = 100): Observable<PageResponse<ReclamationClient>> {
    let httpParams = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    Object.keys(params).forEach(key => {
      if (params[key]) {
        httpParams = httpParams.set(key, params[key]);
      }
    });
    
    return this.http.get<PageResponse<ReclamationClient>>(this.apiUrl, { params: httpParams });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getRecent(): Observable<ApiResponse<ReclamationClient>> {
    return this.http.get<ApiResponse<ReclamationClient>>(`${this.apiUrl}/recent`);
  }

  updateStatut(id: number, statut: string, commentaire?: string): Observable<ApiResponse<ReclamationClient>> {
    let httpParams = new HttpParams().set('statut', statut);
    if (commentaire) {
      httpParams = httpParams.set('commentaire', commentaire);
    }
    return this.http.put<ApiResponse<ReclamationClient>>(`${this.apiUrl}/${id}/statut`, {}, { params: httpParams });
  }

  getHistorique(id: number): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/${id}/historique`);
  }
}
