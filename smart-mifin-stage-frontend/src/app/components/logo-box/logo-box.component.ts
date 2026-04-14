import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'

@Component({
    selector: 'app-logo-box',
    imports: [RouterLink],
    template: `
    <div class="brand">
      <a routerLink="/" class="logo">
        <span class="me-6">
          <img
            src="assets/images/logos/logo-smart-mifin.png"
            alt="logo-small"
            class="logo-sm logo-smart-mifin"
          />
        </span>
<!--        <span class="">-->
<!--          <img-->
<!--            src="assets/images/logo-light.png"-->
<!--            alt="logo-large"-->
<!--            class="logo-lg logo-light"-->
<!--          />-->
<!--          <img-->
<!--            src="assets/images/logo-dark.png"-->
<!--            alt="logo-large"-->
<!--            class="logo-lg logo-dark"-->
<!--          />-->
<!--        </span>-->
      </a>
    </div>
  `,
    styles: `
    @media (max-width: 768px) {
      .logo-box {
        display: none;
      }
    }
    `
})
export class LogoBoxComponent {}
