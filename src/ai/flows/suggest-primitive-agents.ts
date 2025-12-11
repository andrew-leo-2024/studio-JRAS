'use server';

/**
 * @fileOverview Suggests primitive agent roles for a given job.
 *
 * - suggestPrimitiveAgents - A function that handles suggesting primitive agent roles.
 * - SuggestPrimitiveAgentsInput - The input type for the suggestPrimitiveAgents function.
 * - SuggestPrimitiveAgentsOutput - The return type for the suggestPrimitiveAgents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPrimitiveAgentsInputSchema = z.object({
  job: z.string().describe('The job to suggest primitive agents for.'),
});
export type SuggestPrimitiveAgentsInput = z.infer<typeof SuggestPrimitiveAgentsInputSchema>;

const SuggestPrimitiveAgentsOutputSchema = z.object({
  agents: z.array(z.string()).describe('The suggested list of one-word, atomic agents'),
});
export type SuggestPrimitiveAgentsOutput = z.infer<typeof SuggestPrimitiveAgentsOutputSchema>;

export async function suggestPrimitiveAgents(input: SuggestPrimitiveAgentsInput): Promise<SuggestPrimitiveAgentsOutput> {
  return suggestPrimitiveAgentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPrimitiveAgentsPrompt',
  input: {schema: SuggestPrimitiveAgentsInputSchema},
  output: {schema: SuggestPrimitiveAgentsOutputSchema},
  prompt: `Suggest 10 one-word, atomic agents for the following job: {{{job}}}. Return agents as a JSON array of strings.`, 
});

const suggestPrimitiveAgentsFlow = ai.defineFlow(
  {
    name: 'suggestPrimitiveAgentsFlow',
    inputSchema: SuggestPrimitiveAgentsInputSchema,
    outputSchema: SuggestPrimitiveAgentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
