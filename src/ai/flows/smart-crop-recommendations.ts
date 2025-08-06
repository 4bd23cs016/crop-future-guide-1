
'use server';

/**
 * @fileOverview Provides smart crop recommendations.
 *
 * - smartCropRecommendations - A function that returns a list of recommended crops.
 * - SmartCropRecommendationsInput - The input type for the smartCropRecommendations function.
 * - SmartCropRecommendationsOutput - The return type for the smartCropRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartCropRecommendationsInputSchema = z.object({
  location: z
    .string()
    .describe('The location in India for which to get the crop recommendations (district/state).'),
  language: z.string().describe('The language for the response (e.g., "English", "Hindi", "Tamil", "Kannada").'),
});
export type SmartCropRecommendationsInput = z.infer<
  typeof SmartCropRecommendationsInputSchema
>;

const CropRecommendationSchema = z.object({
    cropName: z.string().describe("The name of the recommended crop."),
    riskLevel: z.enum(['low', 'medium', 'high']).describe("The risk level associated with growing this crop."),
    profitScore: z.number().min(0).max(100).describe("A score from 0-100 indicating the profit potential."),
    growthTime: z.number().describe("The estimated time in days for the crop to grow."),
    expectedProfit: z.number().describe("The expected profit in Indian Rupees (₹)."),
    reasons: z.array(z.string()).describe("A list of reasons why this crop is recommended."),
});

const SmartCropRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(CropRecommendationSchema)
    .describe('An array of 3 smart crop recommendations for the specified region.'),
});
export type SmartCropRecommendationsOutput = z.infer<
  typeof SmartCropRecommendationsOutputSchema
>;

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
