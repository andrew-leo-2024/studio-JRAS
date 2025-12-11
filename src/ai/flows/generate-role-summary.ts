'use server';

/**
 * @fileOverview This flow generates a summary for a job role.
 *
 * - generateRoleSummary - A function that generates a summary for a job role.
 * - GenerateRoleSummaryInput - The input type for the generateRoleSummary function.
 * - GenerateRoleSummaryOutput - The return type for the generateRoleSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoleSummaryInputSchema = z.string().describe('The job role to generate a summary for.');
export type GenerateRoleSummaryInput = z.infer<typeof GenerateRoleSummaryInputSchema>;

const GenerateRoleSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the job role.'),
});
export type GenerateRoleSummaryOutput = z.infer<typeof GenerateRoleSummaryOutputSchema>;

export async function generateRoleSummary(input: GenerateRoleSummaryInput): Promise<GenerateRoleSummaryOutput> {
  return generateRoleSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoleSummaryPrompt',
  input: {schema: GenerateRoleSummaryInputSchema},
  output: {schema: GenerateRoleSummaryOutputSchema},
  prompt: `You are an expert in understanding job roles. Please generate a summary for the following job role: {{{$input}}}`,
});

const generateRoleSummaryFlow = ai.defineFlow(
  {
    name: 'generateRoleSummaryFlow',
    inputSchema: GenerateRoleSummaryInputSchema,
    outputSchema: GenerateRoleSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
