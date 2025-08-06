
'use server';

/**
 * @fileOverview Provides smart crop recommendations.
 *
 * - smartCropRecommendations - A function that returns a list of recommended crops.
 */

import {ai} from '@/ai/genkit';
import {
    SmartCropRecommendationsInputSchema,
    SmartCropRecommendationsOutputSchema,
    type SmartCropRecommendationsInput,
    type SmartCropRecommendationsOutput,
} from '@/ai/schemas/smart-crop-recommendations-schemas';

export async function smartCropRecommendations(
  input: SmartCropRecommendationsInput
): Promise<SmartCropRecommendationsOutput> {
  return smartCropRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartCropRecommendationsPrompt',
  input: {schema: SmartCropRecommendationsInputSchema},
  output: {schema: SmartCropRecommendationsOutputSchema},
  prompt: `You are an expert agricultural advisor in India. Based on the provided location, generate 3 smart crop recommendations.

For each recommendation, provide the crop name, risk level (low, medium, high), a profit score (0-100), growth time (in days), expected profit (in Indian Rupees), and a short list of reasons for the recommendation. The recommendations should be based on market analysis and regional data.

All output, including crop names and reasons, MUST be in the following language: {{{language}}}.

Location: {{{location}}}, India
Language: {{{language}}}
`,
});

const smartCropRecommendationsFlow = ai.defineFlow(
  {
    name: 'smartCropRecommendationsFlow',
    inputSchema: SmartCropRecommendationsInputSchema,
    outputSchema: SmartCropRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
