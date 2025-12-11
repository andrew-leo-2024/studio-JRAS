'use client'

import type { Primitive, Composite } from '@/lib/types'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { type LucideIcon } from 'lucide-react'

interface AgentCardProps {
  agent: Primitive | Composite
  onSelectAgent: (agent: Primitive | Composite) => void
  isSelected: boolean
  icon: LucideIcon
}

export function AgentCard({
  agent,
  onSelectAgent,
  isSelected,
  icon: Icon,
}: AgentCardProps) {
  const isComposite = 'composition' in agent

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-lg hover:border-primary/50',
        isSelected && 'border-primary shadow-lg'
      )}
      onClick={() => onSelectAgent(agent)}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-lg">
          <Icon className="size-5 text-primary" />
          {agent.id}
        </CardTitle>
      </CardHeader>
      {isComposite && (agent as Composite).justification && (
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {(agent as Composite).justification}
          </p>
        </CardContent>
      )}
    </Card>
  )
}
