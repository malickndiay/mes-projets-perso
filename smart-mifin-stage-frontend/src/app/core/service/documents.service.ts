import { Injectable } from '@angular/core'
import { HttpParams } from '@angular/common/http'
import { Observable } from 'rxjs'
import { ApiService, ApiResponse } from './api.service'

export interface CategoryDocumentObj {
  name?: string
  label?: string
  description?: string
}

export interface DocumentDTO {
  id?: number
  libelle?: string
  author?: string
  path?: string
  description?: string
  date?: string
  documentTypeId?: number
  category?: CategoryDocumentObj | string
  categoryId?: number
  principal?: boolean
  documentType?: any
}

@Injectable({ providedIn: 'root' })
export class DocumentsService extends ApiService {

  getCategories(): Observable<CategoryDocumentObj[]> {
    return this.get<CategoryDocumentObj[]>('/categorieDocument/categoryDocument')
  }

  getAll(params: Record<string, any> = {}): Observable<ApiResponse<DocumentDTO[]>> {
    return this.get<ApiResponse<DocumentDTO[]>>('/documents', params)
  }

  getById(id: number): Observable<ApiResponse<DocumentDTO>> {
    return this.get<ApiResponse<DocumentDTO>>(`/documents/${id}`)
  }

  create(file: File | null, dto: DocumentDTO): Observable<ApiResponse<DocumentDTO>> {
    const formData = new FormData()
    if (file) formData.append('file', file)
    formData.append('DocumentDTO', JSON.stringify(dto))
    return this.http.post<ApiResponse<DocumentDTO>>(`${this.base}/documents`, formData)
  }

  update(id: number, file: File | null, dto: DocumentDTO): Observable<ApiResponse<DocumentDTO>> {
    const formData = new FormData()
    if (file) formData.append('file', file)
    formData.append('DocumentDTO', JSON.stringify(dto))
    return this.http.put<ApiResponse<DocumentDTO>>(`${this.base}/documents/${id}`, formData)
  }

  remove(id: number): Observable<void> {
    return this.delete<void>(`/documents/${id}`)
  }

  viewBlob(id: number): Observable<Blob> {
    return this.http.get(`${this.base}/documents/${id}/_view`, { responseType: 'blob' })
  }

  downloadUrl(id: number): string {
    return `${this.base}/documents/${id}/_download`
  }

  categoryName(cat: CategoryDocumentObj | string | undefined): string {
    if (!cat) return ''
    if (typeof cat === 'string') return cat
    return (cat as CategoryDocumentObj).name ?? ''
  }

  categoryLabel(cat: CategoryDocumentObj | string | undefined): string {
    if (!cat) return ''
    if (typeof cat === 'string') return cat
    return (cat as CategoryDocumentObj).label ?? (cat as CategoryDocumentObj).name ?? ''
  }
}
