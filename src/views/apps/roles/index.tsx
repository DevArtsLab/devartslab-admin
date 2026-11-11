import { ShieldCheckIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

import { ROLES } from '@/lib/auth'

const RolesPage = () => {
  return (
    <div className='grid gap-6 md:grid-cols-3'>
      {ROLES.map(role => (
        <Card key={role.id}>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <ShieldCheckIcon className='size-4' /> {role.label}
            </CardTitle>
            <CardDescription>{role.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant='secondary'>Clerk role — wiring pending</Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default RolesPage
