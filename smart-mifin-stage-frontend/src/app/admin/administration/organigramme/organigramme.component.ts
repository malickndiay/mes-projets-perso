import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap'
import { OrganigrammeService, OrganigrammeDTO } from '@/app/core/service/organigramme.service'

@Component({
  selector: 'app-organigramme',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModalModule],
  templateUrl: './organigramme.component.html',
})
export class OrganigrammeComponent implements OnInit {
  private service = inject(OrganigrammeService)
  private modalService = inject(NgbModal)

  roots: OrganigrammeDTO[] = []
  loading = false
  expanded: Set<number> = new Set()
  selectedNode: OrganigrammeDTO | null = null
  parentIdForNew: number | null = null

  ngOnInit() { this.load() }

  load() {
    this.loading = true
    this.service.getAll().subscribe({
      next: (data) => {
        this.roots = this.buildTree(data)
        // Expand tous les nœuds racine par défaut
        this.roots.forEach(r => r.id && this.expanded.add(r.id))
        this.loading = false
      },
      error: () => { this.loading = false }
    })
  }

  /**
   * Construit l'arbre à partir de la liste plate.
   * Le champ "organigramme" contient la référence au parent.
   */
  buildTree(flat: OrganigrammeDTO[]): OrganigrammeDTO[] {
    const map = new Map<number, OrganigrammeDTO>()
    flat.forEach(n => map.set(n.id!, { ...n, children: [] }))

    const roots: OrganigrammeDTO[] = []
    map.forEach(node => {
      const parentId = node.organigramme?.id
      if (parentId && map.has(parentId)) {
        map.get(parentId)!.children!.push(node)
      } else {
        roots.push(node)
      }
    })

    // Trier par ordre
    const sortByOrdre = (nodes: OrganigrammeDTO[]) => {
      nodes.sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0))
      nodes.forEach(n => n.children?.length && sortByOrdre(n.children))
    }
    sortByOrdre(roots)
    return roots
  }

  toggle(id: number) {
    this.expanded.has(id) ? this.expanded.delete(id) : this.expanded.add(id)
  }

  isExpanded(id: number) { return this.expanded.has(id) }

  openNew(content: any, parentId?: number) {
    this.selectedNode = { ordre: 0, niveau: parentId ? 2 : 1 }
    this.parentIdForNew = parentId ?? null
    this.modalService.open(content, { centered: true })
  }

  openEdit(content: any, node: OrganigrammeDTO) {
    this.selectedNode = { ...node, children: undefined }
    this.parentIdForNew = null
    this.modalService.open(content, { centered: true })
  }

  save(modal: any) {
    if (!this.selectedNode) return
    const payload = { ...this.selectedNode }
    delete payload.children

    let obs
    if (payload.id) {
      obs = this.service.update(payload.id, payload)
    } else if (this.parentIdForNew) {
      obs = this.service.createChild(this.parentIdForNew, payload)
    } else {
      obs = this.service.create(payload)
    }
    obs.subscribe({
      next: (saved) => {
        modal.close()
        this.load()
        if (this.parentIdForNew) this.expanded.add(this.parentIdForNew)
      }
    })
  }

  confirmDelete(content: any, node: OrganigrammeDTO) {
    this.selectedNode = node
    this.modalService.open(content, { centered: true, size: 'sm' }).result.then(
      () => this.service.remove(node.id!).subscribe(() => this.load()),
      () => {}
    )
  }

  hasChildren(node: OrganigrammeDTO) {
    return node.children && node.children.length > 0
  }

  getNodeDepthClass(level: number): string {
    const colors = ['text-primary', 'text-success', 'text-info', 'text-warning', 'text-secondary']
    return colors[level % colors.length]
  }
}
