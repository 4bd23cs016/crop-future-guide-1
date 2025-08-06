
'use server';

/**
 * @fileOverview An AI flow to identify a crop from an image.
 *
 * - identifyCrop - A function that handles the crop identification process.
 * - IdentifyCropInput - The input type for the identifyCrop function.
 * - IdentifyCropOutput - The return type for the identifyCrop function.
 */

import {ai} from '@/ai/genkit';
import {
    IdentifyCropInputSchema,
    IdentifyCropOutputSchema,
    type IdentifyCropInput,
    type IdentifyCropOutput,
} from '@/ai/schemas/identify-crop-schemas';

export async function identifyCrop(input: IdentifyCropInput): Promise<IdentifyCropOutput> {
  return identifyCropFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyCropPrompt',
  input: {schema: IdentifyCropInputSchema},
  output: {schema: IdentifyCropOutputSchema},
  prompt: `You are an expert botanist. Identify the crop in the provided image.

Use the following image to identify the crop.

Photo: {{media url=photoDataUri}}`,
});

const identifyCropFlow = ai.defineFlow(
  {
    name: 'identifyCropFlow',
    inputSchema: IdentifyCropInputSchema,
    outputSchema: IdentifyCropOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
