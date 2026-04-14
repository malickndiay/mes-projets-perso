import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiResponse, ApiService } from './api.service'
import { AgentDTO } from './agents.service'

export interface ProfileDTO {
  id?: number
  code?: string
  libelle?: string
  portee?: string
  permissions?: any[]
}

export interface UserDTO {
  id?: number
  login?: string
  password?: string
  firstAttempt?: boolean
  status?: boolean
  agentId?: number
  profileId?: number
  agent?: AgentDTO
  profile?: ProfileDTO
}

@Injectable({ providedIn: 'root' })
export class UsersService extends ApiService {

  getAll(params: Record<string, any> = {}): Observable<ApiResponse<UserDTO[]>> {
    return this.get<ApiResponse<UserDTO[]>>('/users', params)
  }

  getById(id: number): Observable<ApiResponse<UserDTO>> {
    return this.get<ApiResponse<UserDTO>>(`/users/${id}`)
  }

  create(user: UserDTO): Observable<ApiResponse<UserDTO>> {
    return this.post<ApiResponse<UserDTO>>('/users', user)
  }

  update(id: number, user: UserDTO): Observable<ApiResponse<UserDTO>> {
    return this.put<ApiResponse<UserDTO>>(`/users/${id}`, user)
  }

  remove(id: number): Observable<void> {
    return this.delete<void>(`/users/${id}`)
  }

  toggleActive(id: number): Observable<void> {
    return this.put<void>(`/users/activeOrDesactive/${id}`, {})
  }
}
