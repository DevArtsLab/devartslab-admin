import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import { ROLES } from '@/lib/auth'

const AREAS = ['Dashboard', 'Mail', 'Calendar', 'Users', 'Site content', 'Theme', 'Roles & Permissions']

const PermissionsPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Permissions</CardTitle>
        <CardDescription>
          Matrix of area access per role. Binds to Clerk organization permissions when auth is wired.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Area</TableHead>
              {ROLES.map(r => (
                <TableHead key={r.id} className='text-center'>
                  {r.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {AREAS.map(area => (
              <TableRow key={area}>
                <TableCell className='font-medium'>{area}</TableCell>
                {ROLES.map(r => (
                  <TableCell key={r.id} className='text-center'>
                    <Checkbox defaultChecked={r.id !== 'viewer' || area === 'Dashboard'} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default PermissionsPage
