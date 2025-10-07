export type AccountType = 'LOCAL' | 'LDAP'

export interface LabelObj {
  text: string
}

export interface Account {
  id: string
  labelInput: string
  labels: LabelObj[]
  type: AccountType
  login: string
  password: string | null
}
