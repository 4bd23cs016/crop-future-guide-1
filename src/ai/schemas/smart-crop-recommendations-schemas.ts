/**
 * @fileOverview Zod schemas and TypeScript types for the smartCropRecommendations flow.
 */
import {z} from 'genkit';

export const SmartCropRecommendationsInputSchema = z.object({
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

export const SmartCropRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(CropRecommendationSchema)
    .describe('An array of 3 smart crop recommendations for the specified region.'),
});
export type SmartCropRecommendationsOutput = z.infer<
  typeof SmartCropRecommendationsOutputSchema
>;
