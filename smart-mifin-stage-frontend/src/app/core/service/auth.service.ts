import { Injectable, inject } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { map } from 'rxjs/operators'
import { CookieService } from 'ngx-cookie-service'
import { environment } from '@environment/environment'
import type { SignInResponse, User } from '@/app/store/authentication/auth.model'

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  user: User | null = null

  public readonly authSessionKey = '_SMART_MIFIN_AUTH_SESSION_KEY_'
  private cookieService = inject(CookieService)

  constructor(private http: HttpClient) {}

  login(login: string, password: string) {
    return this.http
      .post<SignInResponse>(`${environment.apiBaseUrl}/auth/signIn`, {
        login,
        password,
      })
      .pipe(
        map((response) => {
          if (response && response.access_token) {
            this.saveSession(response.access_token)
            const user = this.decodeToken(response.access_token)
            this.user = user
            return user
          }
          throw new Error('Réponse invalide du serveur')
        })
      )
  }

  logout(): void {
    this.removeSession()
    this.user = null
  }

  get session(): string {
    return this.cookieService.get(this.authSessionKey)
  }

  saveSession(token: string): void {
    this.cookieService.set(this.authSessionKey, token)
  }

  removeSession(): void {
    this.cookieService.delete(this.authSessionKey)
  }

  private decodeToken(token: string): User {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return {
        sub: payload.sub,
        auth: payload.auth,
        profile: payload.profile,
        nameAgent: payload.nameAgent,
        fonctionId: payload.fonctionId,
        nameFonction: payload.nameFonction,
        profileLibelle: payload.profileLibelle,
        portee: payload.portee,
        agentId: payload.agentId,
        token,
      }
    } catch {
      return { token }
    }
  }
}
