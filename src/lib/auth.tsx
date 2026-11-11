// Role stub: stands in for Clerk until keys and org membership are wired.
// Hierarchy: viewer < director < owner. Nav items and sections declare the
// roles that can see them; the switcher lets the owner preview every role
// in staging.
import { createContext, useContext, useState, type ReactNode } from 'react'

export type Role = 'viewer' | 'director' | 'owner'

export const ROLES: { id: Role; label: string; description: string }[] = [
  { id: 'viewer', label: 'Viewer', description: 'Read-only dashboards' },
  { id: 'director', label: 'Director', description: 'Runs a department: apps, users, content' },
  { id: 'owner', label: 'Owner', description: 'Full control incl. theme and site visibility' }
]

const ROLE_RANK: Record<Role, number> = { viewer: 0, director: 1, owner: 2 }

export const canSee = (role: Role, required?: Role) => !required || ROLE_RANK[role] >= ROLE_RANK[required]

const RoleContext = createContext<{ role: Role; setRole: (r: Role) => void }>({
  role: 'owner',
  setRole: () => {}
})

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('owner')
  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>
}

export const useRole = () => useContext(RoleContext)
