import { changetheme } from '@/app/store/layout/layout-action'
import { getLayoutColor } from '@/app/store/layout/layout-selector'
import { getUser } from '@/app/store/authentication/authentication.selector'
import { logout } from '@/app/store/authentication/authentication.actions'
import { Component, EventEmitter, Output, inject } from '@angular/core'
import { RouterModule } from '@angular/router'
import { NgbDropdownModule, NgbModal, NgbNavModule } from '@ng-bootstrap/ng-bootstrap'
import { Store } from '@ngrx/store'
import { SimplebarAngularModule } from 'simplebar-angular'
import { TabItems } from './data'
import {
  NotificationDetailModalComponent,
} from '@/app/layouts/notification/notification-detail-modal.component'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-topbar',
  imports: [
    NgbDropdownModule,
    SimplebarAngularModule,
    NgbNavModule,
    RouterModule,
    CommonModule,
  ],
  templateUrl: './topbar.component.html',
  styles: ``,
})
export class TopbarComponent {
  tabItems = TabItems
  store = inject(Store)
  scrollY = 0
  @Output() mobileMenuButtonClicked = new EventEmitter()

  user$ = this.store.select(getUser)

  constructor(private readonly modalService: NgbModal) {
    window.addEventListener('scroll', this.handleScroll, { passive: true })
    this.handleScroll()
  }

  toggleMobileMenu() {
    this.mobileMenuButtonClicked.emit()
  }

  changeTheme() {
    const color = document.documentElement.getAttribute('data-bs-theme')
    if (color == 'light') {
      this.store.dispatch(changetheme({ color: 'dark' }))
    } else {
      this.store.dispatch(changetheme({ color: 'light' }))
    }
    this.store.select(getLayoutColor).subscribe((color) => {
      document.documentElement.setAttribute('data-bs-theme', color)
    })
  }

  handleScroll = () => {
    this.scrollY = window.scrollY
  }

  onLogout(event: Event) {
    event.preventDefault()
    this.store.dispatch(logout())
  }

  openNotificationDetail(notification: any, event?: Event): void {
    if (event) event.stopPropagation()
    const modalRef = this.modalService.open(NotificationDetailModalComponent, {
      centered: true,
      size: 'lg',
      backdrop: 'static',
      keyboard: true,
      scrollable: true,
    })
    modalRef.componentInstance.notification = notification
    modalRef.result.then(
      () => {},
      () => {}
    )
  }
}
