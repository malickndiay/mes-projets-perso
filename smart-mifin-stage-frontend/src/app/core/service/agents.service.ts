import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiResponse, ApiService } from './api.service'

export interface AgentDTO {
  id?: number
  matricule?: string
  nom?: string
  prenom?: string
  adresse?: string
  email?: string
  telephone?: string
  sexe?: string
  situationMatrimoniale?: string
  dateNaissance?: string
  lieuNaissance?: string
  position?: boolean
  src?: string
  fonctionId?: number
  uniteId?: number
  typeAgentId?: number
  unite?: { nom?: string }
  fonction?: { libelle?: string }
}

export interface AgentPage {
  content: AgentDTO[]
  totalElements: number
  totalPages: number
  number: number
  size: number
}

@Injectable({ providedIn: 'root' })
export class AgentsService extends ApiService {

  getAll(params: Record<string, any> = {}): Observable<ApiResponse<AgentDTO[]>> {
    return this.get<ApiResponse<AgentDTO[]>>('/agents', params)
  }

  getById(id: number): Observable<ApiResponse<AgentDTO>> {
    return this.get<ApiResponse<AgentDTO>>(`/agents/${id}`)
  }

  create(agent: AgentDTO): Observable<ApiResponse<AgentDTO>> {
    return this.post<ApiResponse<AgentDTO>>('/agents', agent)
  }

  update(id: number, agent: AgentDTO): Observable<ApiResponse<AgentDTO>> {
    return this.put<ApiResponse<AgentDTO>>(`/agents/${id}`, agent)
  }

  remove(id: number): Observable<void> {
    return this.delete<void>(`/agents/${id}`)
  }

  getPhotoUrl(id: number): string {
    return `${this.base}/agents/${id}/readimage`
  }
}
