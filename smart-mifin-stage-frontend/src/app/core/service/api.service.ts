import { Injectable, inject } from '@angular/core'
import { HttpClient, HttpParams } from '@angular/common/http'
import { Observable } from 'rxjs'
import { environment } from '@environment/environment'

export interface PageMetadata {
  size: number
  totalElements: number
  totalPages: number
  number: number
}

export interface ApiResponse<T> {
  status: string
  payload: T
  message: string
  metadata?: PageMetadata
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  protected http = inject(HttpClient)
  protected base = environment.apiBaseUrl

  get<T>(path: string, params?: Record<string, any>): Observable<T> {
    let httpParams = new HttpParams()
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') {
          httpParams = httpParams.set(k, String(v))
        }
      })
    }
    return this.http.get<T>(`${this.base}${path}`, { params: httpParams })
  }

  post<T>(path: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.base}${path}`, body)
  }

  put<T>(path: string, body: any): Observable<T> {
    return this.http.put<T>(`${this.base}${path}`, body)
  }

  patch<T>(path: string, body?: any): Observable<T> {
    return this.http.patch<T>(`${this.base}${path}`, body ?? {})
  }

  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(`${this.base}${path}`)
  }
}
