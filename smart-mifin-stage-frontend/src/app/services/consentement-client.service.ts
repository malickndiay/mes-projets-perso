import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment/environment';

export interface ConsentementClient {
  id?: number;
  cliId?: number | string;
  clientEmail?: string;
  clientNom?: string;
  type: string;
  statut: boolean;
  dateObtention?: Date | string;
  dateRevocation?: Date | string;
  source?: string;
  conformeLoi?: boolean;
  dateDebut?: Date | string;
  dateFin?: Date | string;
  clientTelephone?: string;
  userId?: number;
  consentementVerifie?: boolean;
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
export class ConsentementClientService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/consentements-client`;

  create(consentement: ConsentementClient): Observable<ApiResponse<ConsentementClient>> {
    return this.http.post<ApiResponse<ConsentementClient>>(this.apiUrl, consentement);
  }

  update(consentement: ConsentementClient): Observable<ApiResponse<ConsentementClient>> {
    return this.http.put<ApiResponse<ConsentementClient>>(`${this.apiUrl}/${consentement.id}`, consentement);
  }

  read(id: number): Observable<ApiResponse<ConsentementClient>> {
    return this.http.get<ApiResponse<ConsentementClient>>(`${this.apiUrl}/${id}`);
  }

  readAll(params: { [key: string]: string } = {}, page = 0, size = 100): Observable<PageResponse<ConsentementClient>> {
    let httpParams = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    Object.keys(params).forEach(key => {
      if (params[key]) {
        httpParams = httpParams.set(key, params[key]);
      }
    });
    
    return this.http.get<PageResponse<ConsentementClient>>(this.apiUrl, { params: httpParams });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getByClient(clientEmail: string): Observable<ApiResponse<ConsentementClient>> {
    return this.http.get<ApiResponse<ConsentementClient>>(`${this.apiUrl}/by-client?clientEmail=${encodeURIComponent(clientEmail)}`);
  }

  getByType(type: string): Observable<ApiResponse<ConsentementClient>> {
    return this.http.get<ApiResponse<ConsentementClient>>(`${this.apiUrl}/by-type?type=${encodeURIComponent(type)}`);
  }
}
