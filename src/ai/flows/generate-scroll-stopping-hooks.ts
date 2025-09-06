'use server';
/**
 * @fileOverview AI-powered scroll-stopping hook generator for content creators.
 *
 * - generateScrollStoppingHooks - Generates a categorized list of scroll-stopping hooks based on niche input.
 * - GenerateScrollStoppingHooksInput - The input type for the generateScrollStoppingHooks function.
 * - GenerateScrollStoppingHooksOutput - The return type for the generateScrollStoppingHooks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateScrollStoppingHooksInputSchema = z.object({
  niche: z
    .string()
    .describe('The content niche for which to generate scroll-stopping hooks.'),
});
export type GenerateScrollStoppingHooksInput = z.infer<
  typeof GenerateScrollStoppingHooksInputSchema
>;

const GenerateScrollStoppingHooksOutputSchema = z.object({
  hooks: z
    .string()
    .describe(
      'A categorized list of scroll-stopping hooks tailored to the input niche.'
    ),
});
export type GenerateScrollStoppingHooksOutput = z.infer<
  typeof GenerateScrollStoppingHooksOutputSchema
>;

export async function generateScrollStoppingHooks(
  input: GenerateScrollStoppingHooksInput
): Promise<GenerateScrollStoppingHooksOutput> {
  return generateScrollStoppingHooksFlow(input);
}

const hookMatrixPrompt = ai.definePrompt({
  name: 'hookMatrixPrompt',
  input: {schema: GenerateScrollStoppingHooksInputSchema},
  output: {schema: GenerateScrollStoppingHooksOutputSchema},
  prompt: `You are an expert content strategist specializing in creating viral hooks.

  Given the following content niche: {{{niche}}}, generate a categorized list of scroll-stopping hooks tailored to that niche.

  The categories should include:
  - Emotional Hooks
  - Question Hooks
  - Controversial Hooks
  - Storytelling Hooks
  - Prediction Hooks

  Each hook should be designed to grab attention and entice viewers to engage with the content. Present each hook as a bullet point under its category. The output MUST be a single string.
`,
});

const generateScrollStoppingHooksFlow = ai.defineFlow(
  {
    name: 'generateScrollStoppingHooksFlow',
    inputSchema: GenerateScrollStoppingHooksInputSchema,
    outputSchema: GenerateScrollStoppingHooksOutputSchema,
  },
  async input => {
    const {output} = await hookMatrixPrompt(input);
    return output!;
  }
);
