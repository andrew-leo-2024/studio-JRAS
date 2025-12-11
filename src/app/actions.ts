'use server';

import { generateRoleSummary } from '@/ai/flows/generate-role-summary';
import { suggestPrimitiveAgents } from '@/ai/flows/suggest-primitive-agents';
import { designCompositeAgents } from '@/ai/flows/design-composite-agents';
import type { AgentSystem, Role, Primitive, Composite, Relation } from '@/lib/types';

export async function generateAgentSystem(jobRole: string): Promise<AgentSystem> {
  if (!jobRole) {
    throw new Error('Job role is required.');
  }

  try {
    const [summaryResult, primitivesResult] = await Promise.all([
      generateRoleSummary(jobRole),
      suggestPrimitiveAgents({ job: jobRole }),
    ]);
    
    const compositesResult = await designCompositeAgents({
      jobRole: jobRole,
      primitiveAgents: primitivesResult.agents,
    });

    const role: Role = {
      id: `role.${jobRole.toLowerCase().replace(/\s+/g, '_')}`,
      name: jobRole,
      summary: summaryResult.summary,
    };

    const primitives: Primitive[] = primitivesResult.agents.map((agentName) => ({
      id: agentName,
    }));

    const composites: Composite[] = compositesResult.map((comp) => ({
      id: comp.compositeAgentName.replace(/\s+/g, ''),
      composition: comp.composition,
      justification: comp.justification,
    }));

    const relations: Relation[] = composites.flatMap(comp => 
      comp.composition.map(prim => ({
        from: comp.id,
        to: prim,
        type: 'part-of',
      }))
    );
    
    return {
      meta: {
        schema_version: '1.0.0',
        generated_at: new Date().toISOString(),
      },
      role,
      primitives,
      composites,
      relations,
    };
  } catch (error) {
    console.error('Error generating agent system:', error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to generate agent system. Please check the server logs and try again.');
  }
}
