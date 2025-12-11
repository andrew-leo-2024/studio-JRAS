'use client'

import {
  BrainCircuit,
  GitGraph,
  Library,
  Puzzle,
  FileText,
  WandSparkles,
} from 'lucide-react'
import type { AgentSystem, Primitive, Composite } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { AgentCard } from './AgentCard'
import { Mermaid } from './Mermaid'

interface AgentSystemViewProps {
  system: AgentSystem | null
  isLoading: boolean
  onSelectAgent: (agent: Primitive | Composite) => void
  selectedAgent: Primitive | Composite | null
}

const RELATION_MAP: Record<string, string> = {
  'part-of': '-->',
  'depends-on': '-.->',
  supervises: '--o',
  verifies: '-. "verifies" .->',
}

const generateMermaidChart = (system: AgentSystem): string => {
  if (!system || (!system.primitives.length && !system.composites.length))
    return ''

  const roleNode = `R["${system.role.name}"]`
  const compositeNodes = system.composites
    .map((c) => `${c.id}:::composite`)
    .join('\n')
  const primitiveNodes = system.primitives
    .map((p) => `${p.id}:::primitive`)
    .join('\n')

  const relations = system.relations
    .map(
      (r) =>
        `  ${r.from} ${RELATION_MAP[r.type] || '-->'} ${r.to}`
    )
    .join('\n')

  const compositeToRole = system.composites
    .map((c) => `  R --> ${c.id}`)
    .join('\n')

  return `
graph TD
  subgraph Role
    ${roleNode}
  end
  subgraph Composites
    ${compositeNodes}
  end
  subgraph Primitives
    ${primitiveNodes}
  end
  ${compositeToRole}
  ${relations}

  classDef role fill:hsl(var(--primary)),stroke:hsl(var(--primary-foreground)),stroke-width:2px,color:hsl(var(--primary-foreground)),font-weight:bold
  classDef composite fill:hsl(var(--secondary)),stroke:hsl(var(--primary)),stroke-width:1px,color:hsl(var(--secondary-foreground))
  classDef primitive fill:hsl(var(--card)),stroke:hsl(var(--border)),stroke-width:1px,color:hsl(var(--card-foreground))

  class R role;
`
}

export function AgentSystemView({
  system,
  isLoading,
  onSelectAgent,
  selectedAgent,
}: AgentSystemViewProps) {
  if (isLoading) {
    return (
      <main className="p-4 md:p-6">
        <div className="grid gap-6">
          <Skeleton className="h-[200px] w-full" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Skeleton className="h-[300px] w-full" />
            <Skeleton className="h-[300px] w-full" />
          </div>
        </div>
      </main>
    )
  }

  if (!system) {
    return (
      <main className="flex h-full flex-1 items-center justify-center p-4 text-center md:p-6">
        <div className="max-w-md">
          <WandSparkles className="mx-auto h-16 w-16 text-muted-foreground" />
          <h2 className="mt-4 font-headline text-2xl font-semibold">
            Welcome to JRAS Architect
          </h2>
          <p className="mt-2 text-muted-foreground">
            Define a job role in the left sidebar to generate a complete,
            epistemically-grounded agent system.
          </p>
        </div>
      </main>
    )
  }

  const mermaidChart = generateMermaidChart(system)

  return (
    <main className="p-4 md:p-6">
      <Tabs defaultValue="summary" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="summary">
            <FileText /> Summary
          </TabsTrigger>
          <TabsTrigger value="primitives">
            <Puzzle /> Primitives
          </TabsTrigger>
          <TabsTrigger value="composites">
            <BrainCircuit /> Composites
          </TabsTrigger>
          <TabsTrigger value="graph">
            <GitGraph /> Graph
          </TabsTrigger>
        </TabsList>
        <TabsContent value="summary">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Role: {system.role.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{system.role.summary}</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="primitives">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Puzzle /> Primitive Agents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[calc(100vh-250px)]">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {system.primitives.map((p) => (
                    <AgentCard
                      key={p.id}
                      agent={p}
                      onSelectAgent={onSelectAgent}
                      isSelected={selectedAgent?.id === p.id}
                      icon={Puzzle}
                    />
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="composites">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <BrainCircuit /> Composite Agents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[calc(100vh-250px)]">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {system.composites.map((c) => (
                    <AgentCard
                      key={c.id}
                      agent={c}
                      onSelectAgent={onSelectAgent}
                      isSelected={selectedAgent?.id === c.id}
                      icon={BrainCircuit}
                    />
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="graph">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <GitGraph />
                Agent Relationship Graph
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-[50vh] items-center justify-center rounded-lg border bg-card p-4">
                {mermaidChart && <Mermaid chart={mermaidChart} />}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
