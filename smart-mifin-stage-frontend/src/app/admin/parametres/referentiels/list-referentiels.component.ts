import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbModalModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap'
import { ReferentielsService, LabelDTO, ReferentielType } from '@/app/core/service/referentiels.service'

@Component({
  selector: 'app-list-referentiels',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModalModule, NgbPaginationModule],
  templateUrl: './list-referentiels.component.html',
})
export class ListReferentielsComponent implements OnInit {
  private service = inject(ReferentielsService)
  private modalService = inject(NgbModal)

  // Vue types
  referentielTypes: ReferentielType[] = []
  loadingTypes = false

  // Vue labels (après sélection d'un type)
  selectedType: ReferentielType | null = null
  labels: LabelDTO[] = []
  totalElements = 0
  page = 1
  size = 10
  loadingLabels = false
  searchLibelle = ''

  // Modal
  selectedLabel: LabelDTO | null = null

  ngOnInit() {
    this.loadTypes()
  }

  loadTypes() {
    this.loadingTypes = true
    this.service.getReferentielTypes().subscribe({
      next: (types) => {
        // types peut être un tableau de strings ou d'objets {name, description}
        this.referentielTypes = types.map(t =>
          typeof t === 'string' ? { name: t as string } : t
        )
        this.loadingTypes = false
      },
      error: () => { this.loadingTypes = false }
    })
  }

  selectType(type: ReferentielType) {
    this.selectedType = type
    this.page = 1
    this.searchLibelle = ''
    this.loadLabels()
  }

  loadLabels() {
    if (!this.selectedType) return
    this.loadingLabels = true
    const params: Record<string, any> = {
      page: this.page - 1,
      size: this.size,
      referentielType: this.selectedType.name,
    }
    if (this.searchLibelle) params['libelle'] = this.searchLibelle
    this.service.getAll(params).subscribe({
      next: (res) => {
        this.labels = res.content ?? res.payload ?? []
        this.totalElements = res.totalElements ?? res.metadata?.totalElements ?? 0
        this.loadingLabels = false
      },
      error: () => { this.loadingLabels = false }
    })
  }

  onSearch() { this.page = 1; this.loadLabels() }
  onPageChange(p: number) { this.page = p; this.loadLabels() }

  backToTypes() {
    this.selectedType = null
    this.labels = []
    this.totalElements = 0
  }

  openModal(content: any, label?: LabelDTO) {
    this.selectedLabel = label
      ? { ...label }
      : { referentielType: this.selectedType?.name }
    this.modalService.open(content, { centered: true })
  }

  save(modal: any) {
    if (!this.selectedLabel) return
    const obs = this.selectedLabel.id
      ? this.service.update(this.selectedLabel.id, this.selectedLabel)
      : this.service.create(this.selectedLabel)
    obs.subscribe({ next: () => { modal.close(); this.loadLabels() } })
  }

  confirmDelete(content: any, label: LabelDTO) {
    this.selectedLabel = label
    this.modalService.open(content, { centered: true, size: 'sm' }).result.then(
      () => this.service.remove(label.id!).subscribe(() => this.loadLabels()),
      () => {}
    )
  }

  typeDescription(type: ReferentielType): string {
    if (type.description) return type.description
    // Convertir SNAKE_CASE en texte lisible
    return type.name.replace(/_/g, ' ').toLowerCase()
      .replace(/\b\w/g, l => l.toUpperCase())
  }
}
