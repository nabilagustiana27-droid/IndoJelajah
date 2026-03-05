'use server';
/**
 * @fileOverview A Genkit flow for summarizing text content.
 *
 * - summarizeContent - A function that handles the content summarization process.
 * - ContentSummarizationInput - The input type for the summarizeContent function.
 * - ContentSummarizationOutput - The return type for the summarizeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentSummarizationInputSchema = z.object({
  content: z.string().describe('The text content to be summarized.'),
});
export type ContentSummarizationInput = z.infer<
  typeof ContentSummarizationInputSchema
>;

const ContentSummarizationOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided text content.'),
});
export type ContentSummarizationOutput = z.infer<
  typeof ContentSummarizationOutputSchema
>;

export async function summarizeContent(
  input: ContentSummarizationInput
): Promise<ContentSummarizationOutput> {
  return summarizeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeContentPrompt',
  input: {schema: ContentSummarizationInputSchema},
  output: {schema: ContentSummarizationOutputSchema},
  prompt: `Please summarize the following text content concisely, focusing on the main points. The summary should be easy to read and understand quickly.

Text:
{{{content}}}`,
});

const summarizeContentFlow = ai.defineFlow(
  {
    name: 'summarizeContentFlow',
    inputSchema: ContentSummarizationInputSchema,
    outputSchema: ContentSummarizationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
