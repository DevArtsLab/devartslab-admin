import { ShieldCheckIcon } from 'lucide-react'

import { ROLES, useRole, type Role } from '@/lib/auth'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

const RoleSwitcher = () => {
  const { role, setRole } = useRole()

  return (
    <div className='flex items-center gap-1.5'>
      <ShieldCheckIcon className='text-muted-foreground size-4 max-sm:hidden' />
      <Select value={role} onValueChange={(v) => setRole(v as Role)}>
        <SelectTrigger className='h-8 w-32 text-xs'>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ROLES.map(r => (
            <SelectItem key={r.id} value={r.id} className='text-xs'>
              {r.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default RoleSwitcher
