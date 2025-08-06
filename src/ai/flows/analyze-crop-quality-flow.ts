
'use server';

/**
 * @fileOverview An AI flow to analyze the quality of a crop from an image.
 *
 * - analyzeCropQuality - A function that handles the crop quality analysis process.
 * - AnalyzeCropQualityInput - The input type for the analyzeCropQuality function.
 * - AnalyzeCropQualityOutput - The return type for the analyzeCropQuality function.
 */

import {ai} from '@/ai/genkit';
import {
    AnalyzeCropQualityInputSchema,
    AnalyzeCropQualityOutputSchema,
    type AnalyzeCropQualityInput,
    type AnalyzeCropQualityOutput,
} from '@/ai/schemas/analyze-crop-quality-schemas';

export async function analyzeCropQuality(input: AnalyzeCropQualityInput): Promise<AnalyzeCropQualityOutput> {
  return analyzeCropQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCropQualityPrompt',
  input: {schema: AnalyzeCropQualityInputSchema},
  output: {schema: AnalyzeCropQualityOutputSchema},
  prompt: `You are an expert agronomist. Analyze the provided image of a crop to assess its quality.

- Examine the image for signs of disease, pests, nutrient deficiencies, or other stress factors.
- Provide a quality score from 0 (very poor) to 100 (excellent).
- List any specific issues you detect.
- Give a concise, actionable recommendation for the farmer to improve the crop's health.
- Based on the primary detected issue, recommend a specific type of fertilizer or treatment. Provide its name, a brief description of how it helps, and a generic public purchase link (e.g., from a major e-commerce site like Amazon or a government portal).

If the image does not appear to contain a recognizable crop, set the qualityScore to 0, provide a note explaining that in the 'recommendations' field, and leave the other fields empty or with default values.

Photo: {{media url=photoDataUri}}`,
});

const analyzeCropQualityFlow = ai.defineFlow(
  {
    name: 'analyzeCropQualityFlow',
    inputSchema: AnalyzeCropQualityInputSchema,
    outputSchema: AnalyzeCropQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
