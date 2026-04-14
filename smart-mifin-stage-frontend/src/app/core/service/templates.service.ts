import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { ApiService, ApiResponse } from './api.service'
import { ProfileDTO } from './users.service'

export interface EnumObj {
  name?: string
  description?: string
}

export interface TemplateDTO {
  id?: number
  libelle?: string
  typeAlerte?: EnumObj | string
  categorieAlerte?: EnumObj | string
  priority?: EnumObj | string
  deadlines?: number
  sendMail?: boolean
  sendSms?: boolean
  message?: string
  profiles?: ProfileDTO[]
  profileIds?: number[]
}

@Injectable({ providedIn: 'root' })
export class TemplatesService extends ApiService {

  getCategories(): Observable<EnumObj[]> {
    return this.get<EnumObj[]>('/templates/readAllCategorieAlerte')
  }

  getAlertTypes(categorieAlerte?: string): Observable<EnumObj[]> {
    const params: Record<string, any> = {}
    if (categorieAlerte) params['categorieAlerte'] = categorieAlerte
    return this.get<EnumObj[]>('/templates/readAllTypeAlerte', params)
  }

  getPriorities(): Observable<EnumObj[]> {
    return this.get<EnumObj[]>('/templates/readAllPriorities')
  }

  getAll(params: Record<string, any> = {}): Observable<ApiResponse<TemplateDTO[]>> {
    return this.get<ApiResponse<TemplateDTO[]>>('/templates', params)
  }

  getById(id: number): Observable<TemplateDTO> {
    return this.get<TemplateDTO>(`/templates/${id}`)
  }

  create(dto: TemplateDTO): Observable<TemplateDTO> {
    return this.post<TemplateDTO>('/templates', dto)
  }

  update(id: number, dto: TemplateDTO): Observable<TemplateDTO> {
    return this.put<TemplateDTO>(`/templates/${id}`, dto)
  }

  remove(id: number): Observable<void> {
    return this.delete<void>(`/templates/${id}`)
  }

  /** Utilitaire : extraire le name d'un enum sérialisé en objet ou string */
  enumName(val: EnumObj | string | undefined): string {
    if (!val) return ''
    if (typeof val === 'string') return val
    return (val as EnumObj).name ?? ''
  }

  enumDesc(val: EnumObj | string | undefined): string {
    if (!val) return ''
    if (typeof val === 'string') return val
    return (val as EnumObj).description ?? (val as EnumObj).name ?? ''
  }
}
