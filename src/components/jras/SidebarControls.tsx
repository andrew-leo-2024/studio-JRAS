'use client'

import { useState } from 'react'
import { WandSparkles, Loader2, Workflow } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar'
import { useSidebar } from '@/components/ui/sidebar'

interface SidebarControlsProps {
  onGenerate: (jobRole: string) => void
  isLoading: boolean
}

export const JrasSidelogo = () => {
  const { state } = useSidebar()
  return (
    <div className="flex items-center gap-2 p-2">
      <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Workflow className="size-5" />
      </div>
      <span
        className="font-headline text-lg font-semibold group-data-[collapsible=icon]:hidden"
        data-state={state}
      >
        JRAS Architect
      </span>
    </div>
  )
}

const suggestedRoles = [
  'AI Governance Architect',
  'Chief AI Officer (CAIO)',
  'CPS–AI Safety Engineer',
  'Synthetic Workforce Designer',
  'Autonomous Systems Auditor',
  'Generalist Multi-Agent Systems Engineer',
]

export function SidebarControls({
  onGenerate,
  isLoading,
}: SidebarControlsProps) {
  const [jobRole, setJobRole] = useState('AI Governance Architect')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (jobRole && !isLoading) {
      onGenerate(jobRole)
    }
  }

  const handleSuggestionClick = (role: string) => {
    setJobRole(role)
    onGenerate(role)
  }

  return (
    <div className="p-2">
      <form onSubmit={handleSubmit}>
        <SidebarGroup>
          <SidebarGroupLabel className="font-headline">
            1. Define Job Role
          </SidebarGroupLabel>
          <SidebarGroupContent className="space-y-4">
            <div>
              <Label htmlFor="job-role" className="sr-only">
                Job Role
              </Label>
              <Input
                id="job-role"
                placeholder="e.g., AI Governance Architect"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || !jobRole}
            >
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <WandSparkles />
              )}
              <span>Generate System</span>
            </Button>
          </SidebarGroupContent>
        </SidebarGroup>
      </form>

      <SidebarGroup>
        <SidebarGroupLabel className="font-headline">
          Suggestions
        </SidebarGroupLabel>
        <SidebarGroupContent className="space-y-1">
          {suggestedRoles.map((role) => (
            <Button
              key={role}
              variant="ghost"
              size="sm"
              className="w-full justify-start text-left"
              onClick={() => handleSuggestionClick(role)}
              disabled={isLoading}
            >
              {role}
            </Button>
          ))}
        </SidebarGroupContent>
      </SidebarGroup>
    </div>
  )
}
