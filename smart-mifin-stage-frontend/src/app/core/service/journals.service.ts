import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiService } from './api.service'

export interface JournalDTO {
  id?: number
  actionType?: string
  ipAddress?: string
  userAgent?: string
  user?: string
  login?: string
  method?: string
  url?: string
  page?: string
  creationDate?: string
}

@Injectable({ providedIn: 'root' })
export class JournalsService extends ApiService {

  getAll(params: Record<string, any> = {}): Observable<any> {
    return this.get<any>('/journals', params)
  }
}
