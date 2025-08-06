
'use server';

/**
 * @fileOverview Fetches all necessary data for the main dashboard in a single flow.
 *
 * - getDashboardData - A function that returns data for price prediction, regional analysis, and optimal crop suggestion.
 */

import {ai} from '@/ai/genkit';
import {
    GetDashboardDataInputSchema,
    GetDashboardDataOutputSchema,
    type GetDashboardDataInput,
    type GetDashboardDataOutput,
} from '@/ai/schemas/dashboard-data-schemas';


export async function getDashboardData(
  input: GetDashboardDataInput
): Promise<GetDashboardDataOutput> {
  return getDashboardDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getDashboardDataPrompt',
  input: {schema: GetDashboardDataInputSchema},
  output: {schema: GetDashboardDataOutputSchema},
  prompt: `You are an expert agricultural advisor in India. Based on the user's input, provide a complete dashboard of information.

User Input:
- Crop Name: {{{cropName}}}
- Location: {{{location}}}, India
- Land Size: {{{landSize}}} hectares

You must provide all three of the following JSON objects:

1.  **pricePrediction**: Predict the price of the crop in Indian Rupees (₹) per quintal at its harvest time, the time to harvest in days, the predicted yield in quintals per hectare, and a short, actionable suggestion.

2.  **regionalAnalysis**: Provide a regional market analysis for a list of 4-5 relevant crops for the given location. The analysis should include the crop name, price trend, number of farmers, price volatility, and current market demand level.

3.  **optimalCrop**: Suggest an alternative crop to the farmer's planned crop if it is likely to yield better profits. Explain the reason for your suggestion.
`,
});

const getDashboardDataFlow = ai.defineFlow(
  {
    name: 'getDashboardDataFlow',
    inputSchema: GetDashboardDataInputSchema,
    outputSchema: GetDashboardDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
