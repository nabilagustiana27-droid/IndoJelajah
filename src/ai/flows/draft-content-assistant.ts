'use server';
/**
 * @fileOverview An AI assistant flow to help administrators generate content (descriptions, tags, image captions) for destinations and articles.
 *
 * - draftContentAssistant - A function that initiates the content drafting process.
 * - DraftContentAssistantInput - The input type for the draftContentAssistant function.
 * - DraftContentAssistantOutput - The return type for the draftContentAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DraftContentAssistantInputSchema = z.object({
  contentType: z
    .enum(['destination', 'article'])
    .describe('The type of content to draft (destination or article).'),
  title: z.string().describe('The title of the destination or article.'),
  keywords: z
    .array(z.string())
    .describe('A list of keywords related to the content.')
    .optional(),
  additionalContext:
    z.string().describe('Any additional context or details for the content.').optional(),
});
export type DraftContentAssistantInput = z.infer<typeof DraftContentAssistantInputSchema>;

const DraftContentAssistantOutputSchema = z.object({
  generatedDescription: z.string().describe('An engaging description for the content.'),
  suggestedTags:
    z.array(z.string()).describe('A list of relevant tags for SEO and categorization.'),
  suggestedImageCaptions:
    z.array(z.string()).describe('A list of suggested captions for images related to the content.'),
});
export type DraftContentAssistantOutput = z.infer<typeof DraftContentAssistantOutputSchema>;

export async function draftContentAssistant(
  input: DraftContentAssistantInput
): Promise<DraftContentAssistantOutput> {
  return draftContentAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'draftContentAssistantPrompt',
  input: {schema: DraftContentAssistantInputSchema},
  output: {schema: DraftContentAssistantOutputSchema},
  prompt: `You are an AI content assistant for a modern Indonesian travel portal named IndoJelajah. Your goal is to help an admin generate engaging descriptions, relevant tags, and suggest image captions based on minimal input for a {{contentType}}.\n\nContent Type: {{contentType}}\nTitle: {{{title}}}\n{{#if keywords}}Keywords: {{#each keywords}}- {{{this}}}\n{{/each}}{{/if}}\n{{#if additionalContext}}Additional Context: {{{additionalContext}}}\n{{/if}}\n\nBased on the provided information, generate:\n1. An engaging and concise description.\n2. 3-5 highly relevant tags (single words or short phrases).\n3. 2-3 suggested image captions that are evocative and descriptive.\n\nEnsure the output is in JSON format, strictly adhering to the output schema provided. Do not include any other text outside the JSON.`,
});

const draftContentAssistantFlow = ai.defineFlow(
  {
    name: 'draftContentAssistantFlow',
    inputSchema: DraftContentAssistantInputSchema,
    outputSchema: DraftContentAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
