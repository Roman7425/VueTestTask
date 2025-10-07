import { defineStore } from 'pinia'
import type { Account, AccountType, LabelObj } from '@/types/accounts'

function parseLabels(input: string): LabelObj[] {
  return input
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((text) => ({ text }))
}
function uid() {
  return Math.random().toString(36).slice(2, 10)
}

export const useAccountsStore = defineStore(
  'accounts',
  () => {
    const items = ref<Account[]>([])

    function addEmpty() {
      items.value.push({
        id: uid(),
        labelInput: '',
        labels: [],
        type: 'LOCAL',
        login: '',
        password: '',
      })
    }

    function remove(id: string) {
      items.value = items.value.filter((a) => a.id !== id)
    }

    function savePartial(id: string, patch: Partial<Account>) {
      const i = items.value.findIndex((a) => a.id === id)
      if (i === -1) return
      const next: Account = { ...items.value[i], ...patch }

      next.labels = parseLabels(next.labelInput || '')

      if (next.type === 'LDAP') next.password = null

      items.value.splice(i, 1, next)
    }

    function validate(a: Account) {
      const errors: Record<string, string | null> = {
        labelInput: a.labelInput.length > 50 ? 'Максимум 50 символов' : null,
        type: !a.type ? 'Обязательное поле' : null,
        login: !a.login
          ? 'Обязательное поле'
          : a.login.length > 100
            ? 'Максимум 100 символов'
            : null,
        password:
          a.type === 'LOCAL'
            ? !a.password
              ? 'Обязательное поле'
              : a.password.length > 100
                ? 'Максимум 100 символов'
                : null
            : null,
      }
      const ok = Object.values(errors).every((e) => !e)
      return { ok, errors }
    }

    return { items, addEmpty, remove, savePartial, validate }
  },
  { persist: true },
)
