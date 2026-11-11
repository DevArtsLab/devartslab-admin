import { useState } from 'react'

import { FileTextIcon, PencilIcon, PlusIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

type Doc = { slug: string; title: string; section: string; updated: string; visible: boolean }

const initialDocs: Doc[] = [
  { slug: '/docs/getting-started', title: 'Getting Started', section: 'Guides', updated: '2026-11-01', visible: true },
  { slug: '/docs/installation', title: 'Installation', section: 'Guides', updated: '2026-10-28', visible: true },
  { slug: '/docs/theming', title: 'Theming', section: 'Customization', updated: '2026-10-20', visible: true },
  { slug: '/docs/components', title: 'Components', section: 'Reference', updated: '2026-10-15', visible: true },
  { slug: '/docs/api', title: 'API Reference', section: 'Reference', updated: '2026-10-10', visible: false }
]

const DocsManager = () => {
  const [docs, setDocs] = useState(initialDocs)

  const toggle = (slug: string, visible: boolean) =>
    setDocs(prev => prev.map(d => (d.slug === slug ? { ...d, visible } : d)))

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between gap-4'>
        <div>
          <CardTitle>Documentation</CardTitle>
          <CardDescription>Pages served on the public docs surface. Authoring and sync wire in later.</CardDescription>
        </div>
        <Button>
          <PlusIcon /> New page
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className='w-8' />
              <TableHead>Title</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Section</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className='text-right'>Visible to public</TableHead>
              <TableHead className='w-16' />
            </TableRow>
          </TableHeader>
          <TableBody>
            {docs.map(doc => (
              <TableRow key={doc.slug}>
                <TableCell>
                  <FileTextIcon className='text-muted-foreground size-4' />
                </TableCell>
                <TableCell className='font-medium'>{doc.title}</TableCell>
                <TableCell className='text-muted-foreground font-mono text-sm'>{doc.slug}</TableCell>
                <TableCell>
                  <Badge variant='secondary'>{doc.section}</Badge>
                </TableCell>
                <TableCell className='text-muted-foreground'>{doc.updated}</TableCell>
                <TableCell className='text-right'>
                  <Switch checked={doc.visible} onCheckedChange={v => toggle(doc.slug, v)} aria-label={`Toggle ${doc.title}`} />
                </TableCell>
                <TableCell>
                  <Button variant='ghost' size='icon'>
                    <PencilIcon className='size-4' />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default DocsManager
