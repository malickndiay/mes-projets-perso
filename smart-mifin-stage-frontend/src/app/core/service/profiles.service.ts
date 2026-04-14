import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiService } from './api.service'
import { ProfileDTO } from './users.service'

// Feature est un objet {name, description, module: {name, description}}
export interface FeatureObj {
  name?: string
  description?: string
  module?: { name?: string; description?: string }
}

// SecurityPermissions est un enum sérialisé sous forme d'objet
export interface SecurityPermission {
  name?: string        // ex: ADD_AGENT
  description?: string // ex: "Ajouter un agent"
  feature?: FeatureObj // ex: {name:"AGENTS", description:"Agents", module:{...}}
}

@Injectable({ providedIn: 'root' })
export class ProfilesService extends ApiService {

  getAll(params: Record<string, any> = {}): Observable<any> {
    return this.get<any>('/profiles', params)
  }

  getById(id: number): Observable<ProfileDTO> {
    return this.get<ProfileDTO>(`/profiles/${id}`)
  }

  create(profile: ProfileDTO): Observable<ProfileDTO> {
    return this.post<ProfileDTO>('/profiles', profile)
  }

  update(id: number, profile: ProfileDTO): Observable<ProfileDTO> {
    return this.put<ProfileDTO>(`/profiles/${id}`, profile)
  }

  remove(id: number): Observable<void> {
    return this.delete<void>(`/profiles/${id}`)
  }

  getAllPermissions(params: Record<string, any> = {}): Observable<SecurityPermission[]> {
    return this.get<SecurityPermission[]>('/permissions', params)
  }

  getModules(): Observable<{ name: string; description: string }[]> {
    return this.get<{ name: string; description: string }[]>('/permissions/readModules')
  }

  getFeaturesByModule(module: string): Observable<FeatureObj[]> {
    return this.get<FeatureObj[]>('/permissions/readFeatureByModule', { module })
  }
}
