
'use client'

import type { Primitive, Composite } from '@/lib/types'
import {
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface AgentDetailViewProps {
  agent: Primitive | Composite | null
}

const DetailItem = ({
  label,
  value,
}: {
  label: string
  value: React.ReactNode
}) => {
  if (!value) return null
  return (
    <div className="grid grid-cols-3 gap-2">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="col-span-2 text-sm">{value}</dd>
    </div>
  )
}

export function AgentDetailView({ agent }: AgentDetailViewProps) {
  if (!agent) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-4 text-center">
        <p className="text-sm text-muted-foreground">
          Select an agent to see its details.
        </p>
      </div>
    )
  }

  const isComposite = 'composition' in agent
  const agentType = isComposite ? 'Composite' : 'Primitive'

  return (
    <>
      <SidebarHeader className="border-b">
        <div className="p-2">
          <h2 className="font-headline text-xl font-semibold">{agent.id}</h2>
          <p className="text-sm text-muted-foreground">{agentType} Agent</p>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-full">
          <div className="p-2">
            <SidebarGroup>
              <SidebarGroupLabel className="font-headline">
                Details
              </SidebarGroupLabel>
              <SidebarGroupContent className="space-y-3">
                <dl className="space-y-2">
                  <DetailItem label="Function" value={agent.function} />
                  {isComposite && (
                    <DetailItem
                      label="Justification"
                      value={(agent as Composite).justification}
                    />
                  )}
                  <Separator />

                  {isComposite && (
                    <DetailItem
                      label="Composition"
                      value={
                        <div className="flex flex-wrap gap-1">
                          {(agent as Composite).composition.map((p) => (
                            <Badge variant="secondary" key={p}>
                              {p}
                            </Badge>
                          ))}
                        </div>
                      }
                    />
                  )}

                  <DetailItem
                    label="Autonomy"
                    value={
                      agent.autonomy_level && (
                        <Badge>{agent.autonomy_level}</Badge>
                      )
                    }
                  />

                  <Separator />

                  <DetailItem
                    label="Processes"
                    value={agent.processes?.join(', ')}
                  />
                  <DetailItem label="Inputs" value={agent.inputs?.join(', ')} />
                  <DetailItem label="Outputs" value={agent.outputs?.join(', ')} />
                </dl>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="font-headline">
                Epistemics
              </SidebarGroupLabel>
              <SidebarGroupContent className="space-y-3">
                <dl className="space-y-2">
                  <DetailItem
                    label="Truth Conditions"
                    value={agent.truth_conditions}
                  />
                  <DetailItem
                    label="Justification Model"
                    value={agent.justification_model}
                  />
                  <DetailItem
                    label="Uncertainty Model"
                    value={agent.uncertainty_model}
                  />
                  <DetailItem
                    label="Belief Revision"
                    value={agent.belief_revision}
                  />
                </dl>
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        </ScrollArea>
      </SidebarContent>
    </>
  )
}
