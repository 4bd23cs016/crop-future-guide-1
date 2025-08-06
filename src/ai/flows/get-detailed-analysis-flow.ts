
'use server';

/**
 * @fileOverview Provides a detailed analysis for a specific crop or suggests profitable crops.
 *
 * - getDetailedAnalysis - A function that returns either a prediction or a list of suggestions.
 */

import {ai} from '@/ai/genkit';
import {
    GetDetailedAnalysisInputSchema,
    GetDetailedAnalysisOutputSchema,
    type GetDetailedAnalysisInput,
    type GetDetailedAnalysisOutput,
} from '@/ai/schemas/detailed-analysis-schemas';

export async function getDetailedAnalysis(
  input: GetDetailedAnalysisInput
): Promise<GetDetailedAnalysisOutput> {
  return getDetailedAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getDetailedAnalysisPrompt',
  input: {schema: GetDetailedAnalysisInputSchema},
  output: {schema: GetDetailedAnalysisOutputSchema},
  prompt: `You are an expert agricultural advisor in India. Your task is to provide a detailed analysis based on the user's input.

User Input:
- Crop Name: {{#if cropName}}"{{{cropName}}}"{{else}}""{{/if}}
- Location: {{{location}}}
- Climatic Conditions: {{{climate}}}
- Soil Conditions: {{{soil}}}
- Land Size: {{{landSize}}} hectares

**Scenario 1: A "cropName" IS provided.**
- If the cropName is present and not an empty string, you MUST return a 'prediction' object for that specific crop.
- Do NOT return a 'suggestions' array in this case.
- The prediction should include: estimated price (range), estimated yield (tonnes/hectare), seasonal suitability score (0-100), and profit potential (High/Medium/Low).

**Scenario 2: The "cropName" is NOT provided or is an empty string.**
- If the cropName is empty, you MUST return a 'suggestions' array containing 3 to 5 of the most profitable seasonal crops/vegetables (e.g., Tomato, Onion, Brinjal, Cabbage) that match the provided location, climate, and soil conditions.
- For EACH suggestion, you must also provide a 'fertilizerRecommendation' object containing the 'name' of a suitable fertilizer and a 'description' of why it is recommended for that crop.
- Do NOT return a 'prediction' object in this case.
- Each suggestion in the array must include: cropName, estimated price (range), estimated yield (tonnes/hectare), seasonal suitability score (0-100), profit potential (High/Medium/Low), a short 'reason' for the suggestion, and the 'fertilizerRecommendation'.

Analyze the user's request and provide the appropriate response structure based on whether a cropName is present or not.
`,
});

const getDetailedAnalysisFlow = ai.defineFlow(
  {
    name: 'getDetailedAnalysisFlow',
    inputSchema: GetDetailedAnalysisInputSchema,
    outputSchema: GetDetailedAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
