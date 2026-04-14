export interface SignInResponse {
  access_token: string
  token_type: string
}

export interface User {
  sub?: string
  auth?: string
  profile?: string
  nameAgent?: string
  fonctionId?: string
  nameFonction?: string
  profileLibelle?: string
  portee?: string
  agentId?: string
  token?: string
}
