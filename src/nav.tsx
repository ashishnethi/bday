import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

type NavApi = {
  locked: boolean
  setLocked: (locked: boolean) => void
}

const NavContext = createContext<NavApi | null>(null)

export function NavProvider({ children }: { children: ReactNode }) {
  const [locked, setLocked] = useState(false)
  return <NavContext.Provider value={{ locked, setLocked }}>{children}</NavContext.Provider>
}

export function useNav() {
  const value = useContext(NavContext)
  if (!value) throw new Error('useNav must be used within NavProvider')
  return value
}
