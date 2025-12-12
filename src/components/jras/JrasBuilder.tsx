'use client'

import { useState } from 'react'
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { AgentSystemView } from '@/components/jras/AgentSystemView'
import { AgentDetailView } from '@/components/jras/AgentDetailView'
import { JrasSidelogo, SidebarControls } from '@/components/jras/SidebarControls'
import type { AgentSystem, Primitive, Composite } from '@/lib/types'
import { useToast } from '@/hooks/use-toast'
import { generateAgentSystem } from '@/app/actions'

export function JrasBuilder() {
  const [agentSystem, setAgentSystem] = useState<AgentSystem | null>(null)
  const [selectedAgent, setSelectedAgent] = useState<
    Primitive | Composite | null
  >(null)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleGenerate = async (jobRole: string) => {
    setIsLoading(true)
    setAgentSystem(null)
    setSelectedAgent(null)
    try {
      const system = await generateAgentSystem(jobRole)
      console.log('Successfully generated Agent System:', system)
      setAgentSystem(system)
    } catch (error) {
      console.error(error)
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description:
          error instanceof Error
            ? error.message
            : 'An unknown error occurred. Please check the server logs.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectAgent = (agent: Primitive | Composite) => {
    setSelectedAgent(agent)
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar
        collapsible="icon"
        className="border-r border-sidebar-border bg-sidebar"
      >
        <SidebarHeader>
          <JrasSidelogo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarControls onGenerate={handleGenerate} isLoading={isLoading} />
        </SidebarContent>
      </Sidebar>

      <SidebarProvider defaultOpen={!!selectedAgent} onOpenChange={(open) => {
        if (!open) {
          setSelectedAgent(null);
        }
      }}>
        <SidebarInset>
          <div className="flex h-svh flex-col">
            <header className="flex h-14 shrink-0 items-center border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="md:hidden" />
                <h1 className="font-headline text-lg font-semibold tracking-tight text-foreground md:text-xl">
                  JRAS Architect
                </h1>
              </div>
            </header>
            <div className="flex-1 overflow-auto">
              <AgentSystemView
                system={agentSystem}
                isLoading={isLoading}
                onSelectAgent={handleSelectAgent}
                selectedAgent={selectedAgent}
              />
            </div>
          </div>
        </SidebarInset>
        <Sidebar
          side="right"
          collapsible="none"
          className="w-0 border-l border-border/20 bg-background peer-data-[state=expanded]:w-[24rem] lg:peer-data-[state=expanded]:w-[26rem] xl:peer-data-[state=expanded]:w-[30rem]"
        >
          <AgentDetailView agent={selectedAgent} />
        </Sidebar>
      </SidebarProvider>
    </SidebarProvider>
  )
}
