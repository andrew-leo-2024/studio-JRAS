'use server';

/**
 * @fileOverview Suggests composite agent compositions from primitive agents.
 *
 * - designCompositeAgents - A function that suggests composite agent compositions.
 * - DesignCompositeAgentsInput - The input type for the designCompositeAgents function.
 * - DesignCompositeAgentsOutput - The return type for the designCompositeAgents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DesignCompositeAgentsInputSchema = z.object({
  jobRole: z.string().describe('The job role for which to design composite agents.'),
  primitiveAgents: z.array(z.string()).describe('A list of available primitive agents.'),
});
export type DesignCompositeAgentsInput = z.infer<typeof DesignCompositeAgentsInputSchema>;

const DesignCompositeAgentsOutputSchema = z.array(z.object({
  compositeAgentName: z.string().describe('The name of the composite agent.'),
  composition: z.array(z.string()).describe('The list of primitive agents in the composition.'),
  justification: z.string().describe('The justification for this composition.'),
}));
export type DesignCompositeAgentsOutput = z.infer<typeof DesignCompositeAgentsOutputSchema>;

export async function designCompositeAgents(input: DesignCompositeAgentsInput): Promise<DesignCompositeAgentsOutput> {
  return designCompositeAgentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'designCompositeAgentsPrompt',
  input: {
    schema: DesignCompositeAgentsInputSchema,
  },
  output: {
    schema: DesignCompositeAgentsOutputSchema,
  },
  prompt: `You are an AI agent that suggests composite agent compositions from a list of primitive agents for a given job role.

Job Role: {{{jobRole}}}

Available Primitive Agents: {{primitiveAgents}}

Suggest several composite agent compositions, explaining the justification for each composition. Be creative and innovative.

Format your answer as a JSON array of objects with compositeAgentName, composition (a list of primitive agents), and justification fields.
`,
});

const designCompositeAgentsFlow = ai.defineFlow(
  {
    name: 'designCompositeAgentsFlow',
    inputSchema: DesignCompositeAgentsInputSchema,
    outputSchema: DesignCompositeAgentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
