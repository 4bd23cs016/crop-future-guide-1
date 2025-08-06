/**
 * @fileOverview Zod schemas and TypeScript types for the analyzeCropQuality flow.
 */

import {z} from 'genkit';

// Input Schema
export const AnalyzeCropQualityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeCropQualityInput = z.infer<typeof AnalyzeCropQualityInputSchema>;


// Fertilizer Recommendation Schema
const FertilizerRecommendationSchema = z.object({
    name: z.string().describe("The name of the recommended fertilizer or treatment product."),
    description: z.string().describe("A brief description of how this product helps address the detected issues."),
    purchaseLink: z.string().url().describe("A direct link to a product page where the farmer can purchase it.")
});

// Output Schema
export const AnalyzeCropQualityOutputSchema = z.object({
    isHealthy: z.boolean().describe("A simple true/false assessment of the crop's health."),
    qualityScore: z.number().min(0).max(100).describe("A quality score from 0 (very poor) to 100 (excellent)."),
    detectedIssues: z.array(z.string()).describe("A list of specific issues detected (e.g., 'Nitrogen deficiency', 'Signs of blight')."),
    recommendations: z.string().describe("A concise, actionable recommendation for the farmer to improve crop health."),
    fertilizerRecommendation: FertilizerRecommendationSchema.optional().describe("A specific fertilizer recommendation to address the primary issue.")
});
export type AnalyzeCropQualityOutput = z.infer<typeof AnalyzeCropQualityOutputSchema>;
