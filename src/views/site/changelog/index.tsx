import { useState } from 'react'

import { PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

type Entry = { version: string; date: string; title: string; status: 'published' | 'draft'; visible: boolean }

const initialEntries: Entry[] = [
  { version: 'v1.3.0', date: '2025-04-10', title: 'Sync engine and component explorer updates', status: 'published', visible: true },
  { version: 'v1.2.0', date: '2025-03-22', title: 'Studio Dashboard live preview and deployment', status: 'published', visible: true },
  { version: 'v1.1.0', date: '2025-02-14', title: 'Theming engine and team workflows', status: 'published', visible: true },
  { version: 'v1.0.0', date: '2025-01-20', title: 'Initial release', status: 'draft', visible: false }
]

const ChangelogManager = () => {
  const [entries, setEntries] = useState(initialEntries)

  const toggle = (version: string, visible: boolean) =>
    setEntries(prev => prev.map(e => (e.version === version ? { ...e, visible } : e)))

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between gap-4'>
        <div>
          <CardTitle>Changelog</CardTitle>
          <CardDescription>Entries shown on the public changelog page. Editing and publishing wire in later.</CardDescription>
        </div>
        <Button>
          <PlusIcon /> New entry
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Version</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className='text-right'>Visible to public</TableHead>
              <TableHead className='w-24' />
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map(entry => (
              <TableRow key={entry.version}>
                <TableCell className='font-mono font-medium'>{entry.version}</TableCell>
                <TableCell className='text-muted-foreground'>{entry.date}</TableCell>
                <TableCell>{entry.title}</TableCell>
                <TableCell>
                  <Badge variant={entry.status === 'published' ? 'default' : 'secondary'}>{entry.status}</Badge>
                </TableCell>
                <TableCell className='text-right'>
                  <Switch checked={entry.visible} onCheckedChange={v => toggle(entry.version, v)} aria-label={`Toggle ${entry.version}`} />
                </TableCell>
                <TableCell>
                  <div className='flex gap-1'>
                    <Button variant='ghost' size='icon'>
                      <PencilIcon className='size-4' />
                    </Button>
                    <Button variant='ghost' size='icon'>
                      <Trash2Icon className='size-4' />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default ChangelogManager
