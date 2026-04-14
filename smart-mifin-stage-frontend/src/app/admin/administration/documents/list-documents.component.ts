import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbModalModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap'
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser'
import {
  DocumentsService, DocumentDTO, CategoryDocumentObj
} from '@/app/core/service/documents.service'

@Component({
  selector: 'app-list-documents',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModalModule, NgbPaginationModule],
  templateUrl: './list-documents.component.html',
})
export class ListDocumentsComponent implements OnInit {
  private svc = inject(DocumentsService)
  private modalService = inject(NgbModal)
  private sanitizer = inject(DomSanitizer)

  documents: DocumentDTO[] = []
  totalElements = 0
  page = 1
  size = 10
  loading = false

  // Categories filter
  categories: CategoryDocumentObj[] = []
  filterCategory = ''

  // Modal form
  selectedDoc: DocumentDTO | null = null
  selectedFile: File | null = null
  saving = false

  // Preview
  previewUrl: SafeResourceUrl | null = null
  previewLoading = false
  previewDoc: DocumentDTO | null = null

  ngOnInit() {
    this.loadCategories()
    this.load()
  }

  loadCategories() {
    this.svc.getCategories().subscribe({
      next: (cats) => { this.categories = cats },
      error: () => {}
    })
  }

  load() {
    this.loading = true
    const params: Record<string, any> = { page: this.page - 1, size: this.size }
    if (this.filterCategory) params['category'] = this.filterCategory
    this.svc.getAll(params).subscribe({
      next: (res: any) => {
        this.documents = res.payload ?? []
        this.totalElements = res.metadata?.totalElements ?? 0
        this.loading = false
      },
      error: () => { this.loading = false }
    })
  }

  onFilterChange() { this.page = 1; this.load() }
  onReset() { this.filterCategory = ''; this.onFilterChange() }
  onPageChange(p: number) { this.page = p; this.load() }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement
    this.selectedFile = input.files?.[0] ?? null
    if (this.selectedFile && this.selectedDoc && !this.selectedDoc.libelle) {
      this.selectedDoc = { ...this.selectedDoc, libelle: this.selectedFile.name }
    }
  }

  openModal(content: any, doc?: DocumentDTO) {
    this.selectedFile = null
    this.selectedDoc = doc
      ? { ...doc }
      : {}
    this.modalService.open(content, { centered: true, size: 'lg' })
  }

  save(modal: any) {
    if (!this.selectedDoc) return
    this.saving = true
    const obs = this.selectedDoc.id
      ? this.svc.update(this.selectedDoc.id, this.selectedFile, this.selectedDoc)
      : this.svc.create(this.selectedFile, this.selectedDoc)
    obs.subscribe({
      next: () => {
        this.saving = false
        modal.close()
        this.load()
      },
      error: () => { this.saving = false }
    })
  }

  confirmDelete(content: any, doc: DocumentDTO) {
    this.selectedDoc = doc
    this.modalService.open(content, { centered: true, size: 'sm' }).result.then(
      () => this.svc.remove(doc.id!).subscribe(() => this.load()),
      () => {}
    )
  }

  download(doc: DocumentDTO) {
    window.open(this.svc.downloadUrl(doc.id!), '_blank')
  }

  view(doc: DocumentDTO, content: any) {
    this.previewDoc = doc
    this.previewLoading = true
    this.previewUrl = null
    const ref = this.modalService.open(content, { centered: true, size: 'xl' })
    this.svc.viewBlob(doc.id!).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob)
        this.previewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url)
        this.previewLoading = false
        ref.result.then(
          () => URL.revokeObjectURL(url),
          () => URL.revokeObjectURL(url)
        )
      },
      error: () => { this.previewLoading = false }
    })
  }

  categoryLabel(cat: CategoryDocumentObj | string | undefined): string {
    return this.svc.categoryLabel(cat)
  }

  categoryName(cat: CategoryDocumentObj | string | undefined): string {
    return this.svc.categoryName(cat)
  }

  isImage(doc: DocumentDTO): boolean {
    const name = (doc.path ?? doc.libelle ?? '').toLowerCase()
    return name.endsWith('.png') || name.endsWith('.jpg') || name.endsWith('.jpeg') || name.endsWith('.gif')
  }
}
