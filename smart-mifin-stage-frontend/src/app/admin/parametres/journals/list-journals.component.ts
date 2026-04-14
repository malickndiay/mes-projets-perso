import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap'
import { JournalsService, JournalDTO } from '@/app/core/service/journals.service'

@Component({
  selector: 'app-list-journals',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbPaginationModule],
  templateUrl: './list-journals.component.html',
})
export class ListJournalsComponent implements OnInit {
  private service = inject(JournalsService)

  journals: JournalDTO[] = []
  totalElements = 0
  page = 1
  size = 15
  loading = false
  filterLogin = ''
  filterAction = ''
  filterDate = ''

  ngOnInit() { this.load() }

  load() {
    this.loading = true
    const params: Record<string, any> = { page: this.page - 1, size: this.size }
    if (this.filterLogin) params['login'] = this.filterLogin
    if (this.filterAction) params['actionType'] = this.filterAction
    if (this.filterDate) params['creationDate'] = this.filterDate
    this.service.getAll(params).subscribe({
      next: (res) => {
        this.journals = res.content ?? res.payload ?? []
        this.totalElements = res.totalElements ?? res.metadata?.totalElements ?? 0
        this.loading = false
      },
      error: () => { this.loading = false }
    })
  }

  onFilter() { this.page = 1; this.load() }
  onPageChange(p: number) { this.page = p; this.load() }
  onReset() { this.filterLogin = ''; this.filterAction = ''; this.filterDate = ''; this.onFilter() }

  methodClass(method?: string) {
    return { GET: 'success', POST: 'primary', PUT: 'warning', DELETE: 'danger', PATCH: 'info' }[method ?? ''] ?? 'secondary'
  }
}
