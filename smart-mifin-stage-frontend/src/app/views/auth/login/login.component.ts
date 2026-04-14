import { login as loginAction } from '@/app/store/authentication/authentication.actions'
import {
  selectAuthLoading,
  selectAuthError,
} from '@/app/store/authentication/authentication.selector'
import { Component, OnInit, inject } from '@angular/core'
import {
  FormsModule,
  ReactiveFormsModule,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms'
import { RouterLink } from '@angular/router'
import { Store } from '@ngrx/store'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  signInForm!: UntypedFormGroup
  submitted: boolean = false

  public fb = inject(UntypedFormBuilder)
  public store = inject(Store)
  loading$ = this.store.select(selectAuthLoading)
  error$ = this.store.select(selectAuthError)

  ngOnInit(): void {
    this.signInForm = this.fb.group({
      login: ['', [Validators.required]],
      password: ['', [Validators.required]],
    })

    const signUpButton = document.getElementById('signUp')
    const signInButton = document.getElementById('signIn')
    const container = document.getElementById('container')

    if (signUpButton && container) {
      signUpButton.addEventListener('click', () => {
        container.classList.add('right-panel-active')
      })
    }

    if (signInButton && container) {
      signInButton.addEventListener('click', () => {
        container.classList.remove('right-panel-active')
      })
    }
  }

  get formValues() {
    return this.signInForm.controls
  }

  togglePassword(input: HTMLInputElement) {
    input.type = input.type === 'password' ? 'text' : 'password'
  }

  getIcon(input: HTMLInputElement): any {
    return {
      off: input.type === 'password',
      on: input.type === 'text',
    }
  }

  onLogin() {
    this.submitted = true
    if (this.signInForm.valid) {
      const login = this.formValues['login'].value
      const password = this.formValues['password'].value
      this.store.dispatch(loginAction({ login, password }))
    }
  }
}
