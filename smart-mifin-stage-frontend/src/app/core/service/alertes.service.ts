import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiService } from './api.service'

// Priority est un enum sérialisé en objet {name, description}
export interface PriorityObj {
  name?: string        // HIGH | MEDIUM | LOW
  description?: string
}

export interface AlerteUserDTO {
  id?: number
  login?: string
}

export interface AlerteDTO {
  id?: number
  message?: string
  date?: string
  read?: boolean
  priority?: PriorityObj | string  // peut être objet ou string selon la version
  user?: AlerteUserDTO
}

export interface AlertePage {
  content: AlerteDTO[]
  totalElements: number
  totalPages: number
  number: number
  size: number
}

@Injectable({ providedIn: 'root' })
export class AlertesService extends ApiService {

  getAll(params: Record<string, any> = {}): Observable<AlertePage> {
    return this.get<AlertePage>('/alertes', params)
  }

  markAsRead(id: number): Observable<void> {
    return this.get<void>(`/alertes/${id}`)
  }
}
