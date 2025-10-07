import { useAccountsStore } from '../../stores/accounts'

export default function useAccountList() {
  const store = useAccountsStore()
  const add = () => store.addEmpty()
  const remove = (id: string) => store.remove(id)
  return { store, add, remove }
}
