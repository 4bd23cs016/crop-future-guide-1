'use server';

/**
 * @fileOverview Predicts the price of a crop at its estimated harvest time.
 *
 * - predictCropPrice - A function that predicts the crop price.
 * - PredictCropPriceInput - The input type for the predictCropPrice function.
 * - PredictCropPriceOutput - The return type for the predictCropPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCropPriceInputSchema = z.object({
  cropName: z.string().describe('The name of the crop to predict the price for.'),
  location: z.string().describe('The location in India where the crop will be grown (district/state).'),
  landSize: z.number().describe('The size of the land in hectares.'),
});
export type PredictCropPriceInput = z.infer<typeof PredictCropPriceInputSchema>;

const PredictCropPriceOutputSchema = z.object({
  predictedPrice: z
    .number()
    .describe('The predicted price of the crop at harvest time in Indian Rupees (₹) per quintal.'),
  timeToHarvest: z
    .number()
    .describe('The estimated time in days until the crop is ready for harvest.'),
  predictedYield: z
    .number()
    .describe('The predicted yield in quintals per hectare.'),
  suggestion: z
    .string()
    .describe('A short, actionable suggestion for the farmer regarding this crop or alternatives.'),
});
export type PredictCropPriceOutput = z.infer<typeof PredictCropPriceOutputSchema>;

export async function predictCropPrice(
  input: PredictCropPriceInput
): Promise<PredictCropPriceOutput> {
  return predictCropPriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictCropPricePrompt',
  input: {schema: PredictCropPriceInputSchema},
  output: {schema: PredictCropPriceOutputSchema},
  prompt: `You are an expert in agricultural economics for India. You will predict the price of a crop in Indian Rupees (₹) per quintal at its harvest time, the time to harvest in days, and the predicted yield in quintals per hectare.

The prediction should be based on the crop name, location in India, and land size.

Crop Name: {{{cropName}}}
Location: {{{location}}}, India
Land Size: {{{landSize}}} hectares

You will also provide a short, actionable suggestion for the farmer. This could be about an alternative crop, a farming technique, or a market timing tip to maximize profit.
`,
});

const predictCropPriceFlow = ai.defineFlow(
  {
    name: 'predictCropPriceFlow',
    inputSchema: PredictCropPriceInputSchema,
    outputSchema: PredictCropPriceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
