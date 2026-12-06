import { useState } from 'react'

import { PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'

import { faqItems } from '../landing/data/faq-content'

const FaqManager = () => {
  const [visible, setVisible] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(faqItems.map((_, i) => [i, true]))
  )

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between gap-4'>
        <div>
          <CardTitle>FAQ</CardTitle>
          <CardDescription>Questions rendered inside the landing page FAQ section. Editing wires in later.</CardDescription>
        </div>
        <Button>
          <PlusIcon /> New question
        </Button>
      </CardHeader>
      <CardContent>
        <Accordion type='multiple' className='w-full'>
          {faqItems.map((item, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <div className='flex items-center gap-3'>
                <AccordionTrigger className='flex-1 text-left'>{item.question}</AccordionTrigger>
                <Switch
                  checked={visible[i]}
                  onCheckedChange={v => setVisible(prev => ({ ...prev, [i]: v }))}
                  aria-label={`Toggle question ${i + 1}`}
                />
                <Button variant='ghost' size='icon'>
                  <PencilIcon className='size-4' />
                </Button>
                <Button variant='ghost' size='icon'>
                  <Trash2Icon className='size-4' />
                </Button>
              </div>
              <AccordionContent className='text-muted-foreground'>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}

export default FaqManager
