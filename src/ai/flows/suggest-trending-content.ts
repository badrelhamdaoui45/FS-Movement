'use server';

/**
 * @fileOverview This file implements an AI flow that suggests trending sports and urban arts content.
 *
 * The flow takes no input and returns a list of content suggestions. It uses a prompt to generate
 * suggestions based on social media trends or seasonal information and filters out irrelevant suggestions.
 *
 * @module ai/flows/suggest-trending-content
 * @exports suggestTrendingContent
 * @exports TrendingContentSuggestionInput
 * @exports TrendingContentSuggestionOutput
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrendingContentSuggestionInputSchema = z.object({})
export type TrendingContentSuggestionInput = z.infer<typeof TrendingContentSuggestionInputSchema>;

const TrendingContentSuggestionOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the content suggestion.'),
      description: z.string().describe('A brief description of the content suggestion.'),
      relevance: z.number().min(0).max(1).describe('A score indicating the relevance of the suggestion (0 to 1).'),
      category: z.string().describe('The category of the content suggestion (e.g., sports, arts, urban).'),
    })
  ).describe('A list of trending content suggestions.'),
});
export type TrendingContentSuggestionOutput = z.infer<typeof TrendingContentSuggestionOutputSchema>;

export async function suggestTrendingContent(): Promise<TrendingContentSuggestionOutput> {
  return suggestTrendingContentFlow({});
}

const trendingContentSuggestionPrompt = ai.definePrompt({
  name: 'trendingContentSuggestionPrompt',
  input: {schema: TrendingContentSuggestionInputSchema},
  output: {schema: TrendingContentSuggestionOutputSchema},
  prompt: `You are an AI assistant designed to suggest trending content for a website focused on sports and urban arts.

  Generate a list of content suggestions based on current social media trends, seasonal events, and popular topics related to sports and urban arts.

  Each suggestion should include a title, a brief description, a relevance score (0 to 1), and a category.

  Filter out any suggestions that are not relevant to sports, urban arts, or the association FS MOVEMENT / FIGHTING SPIRIT KIDS / SPORTS ET ARTS URBAINS.

  Ensure the relevance score accurately reflects the suitability of the suggestion for the target audience and website theme.

  Consider topics like:
  *   Upcoming sports events (e.g., local tournaments, championships)
  *   New trends in urban arts (e.g., street art, graffiti, contemporary dance)
  *   Seasonal activities (e.g., summer sports, winter arts festivals)
  *   Community engagement opportunities
  *   Health and wellness tips related to physical activities

  Format the output as a JSON object matching the following schema:
  {{json schema=TrendingContentSuggestionOutputSchema}}
  `,
});

const suggestTrendingContentFlow = ai.defineFlow(
  {
    name: 'suggestTrendingContentFlow',
    inputSchema: TrendingContentSuggestionInputSchema,
    outputSchema: TrendingContentSuggestionOutputSchema,
  },
  async () => {
    const {output} = await trendingContentSuggestionPrompt({});
    return output!;
  }
);
