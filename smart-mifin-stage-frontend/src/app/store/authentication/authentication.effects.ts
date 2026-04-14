import { Injectable, inject } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { of } from 'rxjs'
import { catchError, exhaustMap, map } from 'rxjs/operators'
import {
  login,
  loginFailure,
  loginSuccess,
  logout,
  logoutSuccess,
} from './authentication.actions'
import { AuthenticationService } from '@/app/core/service/auth.service'

@Injectable()
export class AuthenticationEffects {
  private actions$ = inject(Actions)
  private authService = inject(AuthenticationService)
  private router = inject(Router)
  private route = inject(ActivatedRoute)

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(login),
      exhaustMap(({ login, password }) => {
        return this.authService.login(login, password).pipe(
          map((user) => {
            const returnUrl =
              this.route.snapshot.queryParams['returnUrl'] || '/'
            this.router.navigateByUrl(returnUrl)
            return loginSuccess({ user })
          }),
          catchError((error) => {
            let message = 'Une erreur est survenue lors de la connexion'
            if (error?.status === 401 || error?.status === 400) {
              message = 'Identifiant ou mot de passe incorrect'
            } else if (error?.status === 0) {
              message = 'Impossible de contacter le serveur'
            } else if (error?.error?.message) {
              message = error.error.message
            }
            return of(loginFailure({ error: message }))
          })
        )
      })
    )
  )

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(logout),
      exhaustMap(() => {
        this.authService.logout()
        this.router.navigate(['/auth/log-in'])
        return of(logoutSuccess())
      })
    )
  )
}
