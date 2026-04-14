import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiService } from './api.service'

// ReferentielType est un enum sérialisé sous forme d'objet {name, description}
export interface ReferentielType {
  name: string
  description?: string
}

export interface LabelDTO {
  id?: number
  referentielType?: string
  code?: string
  libelle?: string
  description?: string
  position?: number
  parentId?: number
  parent?: LabelDTO
}

@Injectable({ providedIn: 'root' })
export class ReferentielsService extends ApiService {

  getAll(params: Record<string, any> = {}): Observable<any> {
    return this.get<any>('/labels', params)
  }

  getById(id: number): Observable<LabelDTO> {
    return this.get<LabelDTO>(`/labels/${id}`)
  }

  create(label: LabelDTO): Observable<LabelDTO> {
    return this.post<LabelDTO>('/labels', label)
  }

  update(id: number, label: LabelDTO): Observable<LabelDTO> {
    return this.put<LabelDTO>(`/labels/${id}`, label)
  }

  remove(id: number): Observable<void> {
    return this.delete<void>(`/labels/${id}`)
  }

  // Retourne List<ReferentielType> — objets {name, description}
  getReferentielTypes(): Observable<ReferentielType[]> {
    return this.get<ReferentielType[]>('/labels/referentielTypes')
  }
}
