// src/ai/flows/ai-summarize-research.ts
'use server';

/**
 * @fileOverview AI Research Assistant for answering complex research questions with summarized, sourced answers.
 *
 * - aiSummarizeResearch - A function that handles the research summarization process.
 * - AiSummarizeResearchInput - The input type for the aiSummarizeResearch function.
 * - AiSummarizeResearchOutput - The return type for the aiSummarizeResearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSummarizeResearchInputSchema = z.object({
  query: z.string().describe('The complex research question to be answered.'),
});
export type AiSummarizeResearchInput = z.infer<typeof AiSummarizeResearchInputSchema>;

const AiSummarizeResearchOutputSchema = z.object({
  summary: z.string().describe('The summarized answer to the research question with sources.'),
});
export type AiSummarizeResearchOutput = z.infer<typeof AiSummarizeResearchOutputSchema>;

export async function aiSummarizeResearch(input: AiSummarizeResearchInput): Promise<AiSummarizeResearchOutput> {
  return aiSummarizeResearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSummarizeResearchPrompt',
  input: {schema: AiSummarizeResearchInputSchema},
  output: {schema: AiSummarizeResearchOutputSchema},
  prompt: `You are an AI Research Assistant that provides summarized, sourced answers to complex research questions.

  Question: {{{query}}}

  Provide a detailed summary with links to sources from the web. Format the summary using bullet points for clarity.
  `,
});

const aiSummarizeResearchFlow = ai.defineFlow(
  {
    name: 'aiSummarizeResearchFlow',
    inputSchema: AiSummarizeResearchInputSchema,
    outputSchema: AiSummarizeResearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
