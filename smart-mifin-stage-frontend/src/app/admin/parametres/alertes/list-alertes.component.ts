import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbModalModule, NgbNavModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap'
import {
  TemplatesService, TemplateDTO, EnumObj
} from '@/app/core/service/templates.service'
import { ProfilesService } from '@/app/core/service/profiles.service'
import { ProfileDTO } from '@/app/core/service/users.service'

@Component({
  selector: 'app-list-alertes',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbNavModule, NgbModalModule, NgbPaginationModule],
  templateUrl: './list-alertes.component.html',
})
export class ListAlertesComponent implements OnInit {
  private svc = inject(TemplatesService)
  private profilesSvc = inject(ProfilesService)
  private modalService = inject(NgbModal)

  // Categories (tabs)
  categories: EnumObj[] = []
  activeCategory = ''
  loadingCategories = false

  // Templates
  templates: TemplateDTO[] = []
  totalElements = 0
  page = 1
  size = 10
  loadingTemplates = false

  // Form data
  alertTypes: EnumObj[] = []
  priorities: EnumObj[] = []
  profiles: ProfileDTO[] = []

  // Modal form
  selectedTemplate: TemplateDTO | null = null
  saving = false
  deleting = false

  ngOnInit() {
    this.loadCategories()
  }

  loadCategories() {
    this.loadingCategories = true
    this.svc.getCategories().subscribe({
      next: (cats) => {
        this.categories = cats
        if (cats.length > 0) {
          this.activeCategory = cats[0].name ?? ''
          this.loadTemplates()
        }
        this.loadingCategories = false
      },
      error: () => { this.loadingCategories = false }
    })
  }

  onCategoryChange(catName: string) {
    this.activeCategory = catName
    this.page = 1
    this.loadTemplates()
  }

  loadTemplates() {
    this.loadingTemplates = true
    const params: Record<string, any> = {
      categorieAlerte: this.activeCategory,
      page: this.page - 1,
      size: this.size,
    }
    this.svc.getAll(params).subscribe({
      next: (res) => {
        this.templates = (res as any).payload ?? []
        const meta = (res as any).metadata
        this.totalElements = meta?.totalElements ?? 0
        this.loadingTemplates = false
      },
      error: () => { this.loadingTemplates = false }
    })
  }

  onPageChange(p: number) { this.page = p; this.loadTemplates() }

  openModal(content: any, template?: TemplateDTO) {
    this.selectedTemplate = template
      ? { ...template, profileIds: template.profiles?.map(p => p.id!) ?? template.profileIds ?? [] }
      : { categorieAlerte: this.activeCategory, sendMail: false, sendSms: false, profileIds: [] }

    // Load form data if not already loaded
    if (this.alertTypes.length === 0) {
      this.svc.getAlertTypes(this.activeCategory).subscribe(t => this.alertTypes = t)
      this.svc.getPriorities().subscribe(p => this.priorities = p)
      this.profilesSvc.getAll({ size: 500 }).subscribe((res: any) => {
        this.profiles = res.content ?? res.payload ?? []
      })
    } else {
      // Reload alert types for active category
      this.svc.getAlertTypes(this.activeCategory).subscribe(t => this.alertTypes = t)
    }

    this.modalService.open(content, { centered: true, size: 'xl' })
  }

  save(modal: any) {
    if (!this.selectedTemplate) return
    this.saving = true
    const dto = { ...this.selectedTemplate }
    const obs = dto.id
      ? this.svc.update(dto.id, dto)
      : this.svc.create(dto)
    obs.subscribe({
      next: () => {
        this.saving = false
        modal.close()
        this.loadTemplates()
      },
      error: () => { this.saving = false }
    })
  }

  confirmDelete(content: any, template: TemplateDTO) {
    this.selectedTemplate = template
    this.modalService.open(content, { centered: true, size: 'sm' }).result.then(
      () => {
        this.svc.remove(template.id!).subscribe(() => this.loadTemplates())
      },
      () => {}
    )
  }

  enumName(val: EnumObj | string | undefined): string {
    return this.svc.enumName(val)
  }

  enumDesc(val: EnumObj | string | undefined): string {
    return this.svc.enumDesc(val)
  }

  priorityBadgeClass(priority: EnumObj | string | undefined): string {
    const map: Record<string, string> = {
      HIGH: 'bg-danger-subtle text-danger',
      MEDIUM: 'bg-warning-subtle text-warning',
      LOW: 'bg-info-subtle text-info',
    }
    return map[this.enumName(priority)] ?? 'bg-secondary-subtle text-secondary'
  }

  isProfileSelected(profileId: number): boolean {
    return (this.selectedTemplate?.profileIds ?? []).includes(profileId)
  }

  toggleProfile(profileId: number) {
    if (!this.selectedTemplate) return
    const ids = [...(this.selectedTemplate.profileIds ?? [])]
    const idx = ids.indexOf(profileId)
    if (idx >= 0) {
      ids.splice(idx, 1)
    } else {
      ids.push(profileId)
    }
    this.selectedTemplate = { ...this.selectedTemplate, profileIds: ids }
  }
}
