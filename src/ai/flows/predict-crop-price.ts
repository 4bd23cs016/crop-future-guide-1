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
  location: z.string().describe('The location in India where the crop will be grown.'),
  soilType: z.string().describe('The type of soil (e.g., Loam, Clay, Sand).'),
  annualRainfall: z
    .number()
    .describe('The annual rainfall in millimeters.'),
  avgTemperature: z
    .number()
    .describe('The average temperature in Celsius.'),
});
export type PredictCropPriceInput = z.infer<typeof PredictCropPriceInputSchema>;

const PredictCropPriceOutputSchema = z.object({
  predictedPrice: z
    .number()
    .describe('The predicted price of the crop at harvest time in Indian Rupees (₹).'),
  timeToHarvest: z
    .number()
    .describe('The estimated time in days until the crop is ready for harvest.'),
  predictedYield: z
    .number()
    .describe('The predicted yield in kilograms per hectare.'),
  suggestion: z
    .string()
    .describe('Suggestion of alternative crops that could yield better profits'),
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
  prompt: `You are an expert in agricultural economics for India. You will predict the price of a crop in Indian Rupees (₹) at its harvest time, the time to harvest, and the predicted yield, given the crop name, location, and environmental factors.

Crop Name: {{{cropName}}}
Location: {{{location}}}, India
Soil Type: {{{soilType}}}
Annual Rainfall (mm): {{{annualRainfall}}}
Average Temperature (°C): {{{avgTemperature}}}

You will also suggest alternative crops that could yield better profits, considering current market trends and local farming activities in India.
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
