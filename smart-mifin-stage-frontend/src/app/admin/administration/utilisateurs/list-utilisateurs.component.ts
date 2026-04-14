import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbModalModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap'
import { UsersService, UserDTO } from '@/app/core/service/users.service'
import { AgentsService, AgentDTO } from '@/app/core/service/agents.service'
import { ProfilesService } from '@/app/core/service/profiles.service'
import { ProfileDTO } from '@/app/core/service/users.service'

@Component({
  selector: 'app-list-utilisateurs',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModalModule, NgbPaginationModule],
  templateUrl: './list-utilisateurs.component.html',
})
export class ListUtilisateursComponent implements OnInit {
  private usersService = inject(UsersService)
  private agentsService = inject(AgentsService)
  private profilesService = inject(ProfilesService)
  private modalService = inject(NgbModal)

  users: UserDTO[] = []
  agents: AgentDTO[] = []
  profiles: ProfileDTO[] = []
  totalElements = 0
  page = 1
  size = 10
  loading = false
  search = ''
  selectedUser: UserDTO | null = null

  ngOnInit() {
    this.loadUsers()
    this.loadAgents()
    this.loadProfiles()
  }

  loadUsers() {
    this.loading = true
    const params: Record<string, any> = { page: this.page - 1, size: this.size }
    if (this.search) params['login'] = this.search
    this.usersService.getAll(params).subscribe({
      next: (res) => {
        this.users = res.payload ?? []
        this.totalElements = res.metadata?.totalElements ?? 0
        this.loading = false
      },
      error: () => { this.loading = false }
    })
  }

  loadAgents() {
    this.agentsService.getAll({ page: 0, size: 200 }).subscribe({
      next: (res) => { this.agents = res.payload ?? [] }
    })
  }

  loadProfiles() {
    this.profilesService.getAll({ page: 0, size: 100 }).subscribe({
      next: (res) => { this.profiles = res.content ?? res.payload ?? [] }
    })
  }

  onSearch() { this.page = 1; this.loadUsers() }
  onPageChange(p: number) { this.page = p; this.loadUsers() }

  openModal(content: any, user?: UserDTO) {
    this.selectedUser = user ? { ...user } : { status: true }
    this.modalService.open(content, { centered: true, size: 'lg' })
  }

  save(modal: any) {
    if (!this.selectedUser) return
    const obs = this.selectedUser.id
      ? this.usersService.update(this.selectedUser.id, this.selectedUser)
      : this.usersService.create(this.selectedUser)
    obs.subscribe({ next: () => { modal.close(); this.loadUsers() } })
  }

  toggleActive(user: UserDTO) {
    this.usersService.toggleActive(user.id!).subscribe(() => this.loadUsers())
  }

  confirmDelete(content: any, user: UserDTO) {
    this.selectedUser = user
    this.modalService.open(content, { centered: true, size: 'sm' }).result.then(
      () => this.usersService.remove(user.id!).subscribe(() => this.loadUsers()),
      () => {}
    )
  }

  agentName(agent?: AgentDTO) {
    if (!agent) return '—'
    return `${agent.nom ?? ''} ${agent.prenom ?? ''}`.trim()
  }
}
