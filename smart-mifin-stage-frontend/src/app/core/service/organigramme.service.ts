import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiService } from './api.service'

export interface TypeUniteDTO {
  id?: number
  libelle?: string
  code?: string
  parent?: TypeUniteDTO
}

export interface OrganigrammeDTO {
  id?: number
  name?: string          // champ backend = "name" (pas "nom")
  code?: string
  typeUnite?: TypeUniteDTO
  typeUniteId?: number
  organigramme?: OrganigrammeDTO  // référence au parent
  niveau?: number
  ordre?: number
  isArchived?: boolean
  children?: OrganigrammeDTO[]   // calculé côté frontend pour l'arbre
}

@Injectable({ providedIn: 'root' })
export class OrganigrammeService extends ApiService {

  getParents(): Observable<OrganigrammeDTO[]> {
    return this.get<OrganigrammeDTO[]>('/organigramme')
  }

  getAll(): Observable<OrganigrammeDTO[]> {
    return this.get<OrganigrammeDTO[]>('/organigramme/allListOfOrganigramme')
  }

  getById(id: number): Observable<OrganigrammeDTO> {
    return this.get<OrganigrammeDTO>(`/organigramme/${id}`)
  }

  create(dto: OrganigrammeDTO): Observable<OrganigrammeDTO> {
    return this.post<OrganigrammeDTO>('/organigramme', dto)
  }

  createChild(parentId: number, dto: OrganigrammeDTO): Observable<OrganigrammeDTO> {
    return this.post<OrganigrammeDTO>(`/organigramme/${parentId}`, dto)
  }

  update(id: number, dto: OrganigrammeDTO): Observable<OrganigrammeDTO> {
    return this.put<OrganigrammeDTO>(`/organigramme/${id}`, dto)
  }

  remove(id: number): Observable<void> {
    return this.delete<void>(`/organigramme/${id}`)
  }
}
