import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment/environment';

export interface Client {
  id?: number;
  nom: string;
  prenom?: string;
  email?: string;
  telephone: string;
  adresse?: string;
  dateNaissance?: Date;
  sexe?: string;
  actif?: boolean;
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

export interface ApiResponse<T> {
  payload?: T;
  message?: string;
  status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/clients`;

  create(client: Client): Observable<ApiResponse<Client>> {
    console.log('Sending POST to:', this.apiUrl);
    console.log('Client data:', client);
    return this.http.post<ApiResponse<Client>>(this.apiUrl, client);
  }

  update(client: Client): Observable<ApiResponse<Client>> {
    return this.http.put<ApiResponse<Client>>(`${this.apiUrl}/${client.id}`, client);
  }

  read(id: number): Observable<ApiResponse<Client>> {
    return this.http.get<ApiResponse<Client>>(`${this.apiUrl}/${id}`);
  }

  readAll(params: { [key: string]: string } = {}, page = 0, size = 10): Observable<PageResponse<Client>> {
    let httpParams = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    Object.keys(params).forEach(key => {
      if (params[key]) {
        httpParams = httpParams.set(key, params[key]);
      }
    });
    
    return this.http.get<PageResponse<Client>>(this.apiUrl, { params: httpParams });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
