import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbModalModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap'
import { AgentsService, AgentDTO } from '@/app/core/service/agents.service'

@Component({
  selector: 'app-list-agents',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModalModule, NgbPaginationModule],
  templateUrl: './list-agents.component.html',
})
export class ListAgentsComponent implements OnInit {
  private agentsService = inject(AgentsService)
  private modalService = inject(NgbModal)

  agents: AgentDTO[] = []
  totalElements = 0
  page = 1
  size = 10
  loading = false
  search = ''
  selectedAgent: AgentDTO | null = null

  ngOnInit() {
    this.loadAgents()
  }

  loadAgents() {
    this.loading = true
    const params: Record<string, any> = { page: this.page - 1, size: this.size }
    if (this.search) params['nom'] = this.search

    this.agentsService.getAll(params).subscribe({
      next: (res) => {
        this.agents = res.payload ?? []
        this.totalElements = res.metadata?.totalElements ?? 0
        this.loading = false
      },
      error: () => { this.loading = false }
    })
  }

  onSearch() {
    this.page = 1
    this.loadAgents()
  }

  onPageChange(p: number) {
    this.page = p
    this.loadAgents()
  }

  openModal(content: any, agent?: AgentDTO) {
    this.selectedAgent = agent ? { ...agent } : {}
    this.modalService.open(content, { centered: true, size: 'lg' })
  }

  save(modal: any) {
    if (!this.selectedAgent) return
    const obs = this.selectedAgent.id
      ? this.agentsService.update(this.selectedAgent.id, this.selectedAgent)
      : this.agentsService.create(this.selectedAgent)
    obs.subscribe({ next: () => { modal.close(); this.loadAgents() } })
  }

  confirmDelete(content: any, agent: AgentDTO) {
    this.selectedAgent = agent
    this.modalService.open(content, { centered: true, size: 'sm' }).result.then(
      () => this.agentsService.remove(agent.id!).subscribe(() => this.loadAgents()),
      () => {}
    )
  }

  photoUrl(id: number) {
    return this.agentsService.getPhotoUrl(id)
  }
}
