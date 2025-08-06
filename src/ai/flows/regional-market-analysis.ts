'use server';

/**
 * @fileOverview Provides regional market analysis for various crops in India.
 *
 * - regionalMarketAnalysis - A function that returns market data for crops in a region.
 * - RegionalMarketAnalysisInput - The input type for the regionalMarketAnalysis function.
 * - RegionalMarketAnalysisOutput - The return type for the regionalMarket-analysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RegionalMarketAnalysisInputSchema = z.object({
  location: z
    .string()
    .describe('The location in India for which to get the market analysis (district/state).'),
});
export type RegionalMarketAnalysisInput = z.infer<
  typeof RegionalMarketAnalysisInputSchema
>;

const CropAnalysisSchema = z.object({
  cropName: z.string().describe('The name of the crop.'),
  trend: z
    .enum(['up', 'down', 'stable'])
    .describe("The current price trend ('up', 'down', or 'stable')."),
  farmersCount: z.number().describe('The number of farmers growing this crop in the region.'),
  volatility: z
    .enum(['high', 'medium', 'low'])
    .describe("The price volatility ('high', 'medium', or 'low')."),
  demandLevel: z
    .number()
    .min(0)
    .max(100)
    .describe('The current demand level percentage (0-100).'),
});

const RegionalMarketAnalysisOutputSchema = z.object({
  analysis: z
    .array(CropAnalysisSchema)
    .describe('An array of crop analysis objects for the specified region.'),
});
export type RegionalMarketAnalysisOutput = z.infer<
  typeof RegionalMarketAnalysisOutputSchema
>;

export async function regionalMarketAnalysis(
  input: RegionalMarketAnalysisInput
): Promise<RegionalMarketAnalysisOutput> {
  return regionalMarketAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'regionalMarketAnalysisPrompt',
  input: {schema: RegionalMarketAnalysisInputSchema},
  output: {schema: RegionalMarketAnalysisOutputSchema},
  prompt: `You are an expert agricultural market analyst for India. Provide a regional market analysis for a list of 4-5 relevant crops for the given location.

The analysis should include the crop name, price trend, number of farmers, price volatility, and current market demand level.

Location: {{{location}}}, India
`,
});

const regionalMarketAnalysisFlow = ai.defineFlow(
  {
    name: 'regionalMarketAnalysisFlow',
    inputSchema: RegionalMarketAnalysisInputSchema,
    outputSchema: RegionalMarketAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
