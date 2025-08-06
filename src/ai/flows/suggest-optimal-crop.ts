'use server';

/**
 * @fileOverview An AI agent that suggests optimal crops for farmers based on market trends and local activities.
 *
 * - suggestOptimalCrop - A function that suggests optimal crops.
 * - SuggestOptimalCropInput - The input type for the suggestOptimalCrop function.
 * - SuggestOptimalCropOutput - The return type for the suggestOptimalCrop function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalCropInputSchema = z.object({
  cropName: z.string().describe('The name of the crop the farmer is planning to grow.'),
  location: z.string().describe('The location of the farm in India.'),
});
export type SuggestOptimalCropInput = z.infer<typeof SuggestOptimalCropInputSchema>;

const SuggestOptimalCropOutputSchema = z.object({
  suggestedCrop: z.string().describe('The name of the suggested optimal crop.'),
  reason: z.string().describe('The reason for suggesting the optimal crop, based on market trends and local activities in India.'),
});
export type SuggestOptimalCropOutput = z.infer<typeof SuggestOptimalCropOutputSchema>;

export async function suggestOptimalCrop(input: SuggestOptimalCropInput): Promise<SuggestOptimalCropOutput> {
  return suggestOptimalCropFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalCropPrompt',
  input: {schema: SuggestOptimalCropInputSchema},
  output: {schema: SuggestOptimalCropOutputSchema},
  prompt: `You are an agricultural advisor helping farmers in India decide which crops to plant for optimal profit.

  Consider current market trends, local farming activities, and the farmer's location within India.
  Suggest an alternative crop to the farmer's planned crop if it is likely to yield better profits.

  Farmer is planning to grow: {{{cropName}}}
  Farm Location: {{{location}}}, India

  Suggest an alternative crop and explain the reason for your suggestion.
`,
});

const suggestOptimalCropFlow = ai.defineFlow(
  {
    name: 'suggestOptimalCropFlow',
    inputSchema: SuggestOptimalCropInputSchema,
    outputSchema: SuggestOptimalCropOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
