import type { Account, AccountType } from '../../types/accounts'
import { useAccountsStore } from '../../stores/accounts'

type Emits = (e: 'remove', id: string) => void

export default function useAccountRow(props: { account: Account }, emit: Emits) {
  const store = useAccountsStore()

  const labelInput = ref(props.account.labelInput)
  const type = ref<AccountType>(props.account.type)
  const login = ref(props.account.login)
  const password = ref(props.account.password ?? '')

  const errors = reactive<{
    labelInput: string | null
    type: string | null
    login: string | null
    password: string | null
  }>({
    labelInput: null,
    type: null,
    login: null,
    password: null,
  })

  const typeOptions = [
    { label: 'Локальная', value: 'LOCAL' as AccountType },
    { label: 'LDAP', value: 'LDAP' as AccountType },
  ]

  function validateAndSave() {
    const patch: Partial<Account> = {
      labelInput: labelInput.value,
      type: type.value,
      login: login.value,
      password: type.value === 'LDAP' ? null : (password.value ?? ''),
    }

    store.savePartial(props.account.id, patch)
    const { errors: es } = store.validate({ ...props.account, ...patch })
    errors.labelInput = es.labelInput
    errors.type = es.type
    errors.login = es.login
    errors.password = es.password
  }

  function onChangeType(v: AccountType) {
    type.value = v
    if (v === 'LDAP') password.value = ''
    validateAndSave()
  }

  function onBlurAny() {
    validateAndSave()
  }

  function remove() {
    emit('remove', props.account.id)
  }

  return {
    labelInput,
    type,
    login,
    password,
    errors,
    typeOptions,
    onChangeType,
    onBlurAny,
    remove,
  }
}
