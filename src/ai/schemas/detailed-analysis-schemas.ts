/**
 * @fileOverview Zod schemas and TypeScript types for the getDetailedAnalysis flow.
 */

import {z} from 'genkit';

// Input Schema
export const GetDetailedAnalysisInputSchema = z.object({
  cropName: z.string().optional().describe('The name of the crop. If not provided, suggestions will be generated.'),
  location: z.string().describe('The location (e.g., district, state) for the analysis.'),
  climate: z.string().describe('The climatic conditions (e.g., Tropical, Hot and humid).'),
  soil: z.string().describe('The soil conditions (e.g., Loamy, Well-drained).'),
  landSize: z.coerce.number().describe('The size of the land in hectares.'),
});
export type GetDetailedAnalysisInput = z.infer<typeof GetDetailedAnalysisInputSchema>;

const FertilizerRecommendationSchema = z.object({
    name: z.string().describe("The name of the recommended fertilizer product."),
    description: z.string().describe("A brief description of how this fertilizer helps the specific crop."),
});

// Output Schemas
const CropPredictionSchema = z.object({
  cropName: z.string().describe('The name of the crop.'),
  estimatedPrice: z.string().describe('The estimated price range (current and forecasted) in INR per kg or quintal.'),
  estimatedYield: z.string().describe('The estimated yield in tonnes/hectare.'),
  seasonalSuitability: z.number().min(0).max(100).describe('A score (0-100) indicating how suitable the current season is for this crop.'),
  profitPotential: z.string().describe("A textual description of the profit potential ('High', 'Medium', 'Low')."),
});
export type CropPrediction = z.infer<typeof CropPredictionSchema>;


const CropSuggestionSchema = z.object({
  cropName: z.string().describe('The name of the suggested crop.'),
  estimatedPrice: z.string().describe('The estimated price range (current and forecasted) in INR per kg or quintal.'),
  estimatedYield: z.string().describe('The estimated yield in tonnes/hectare.'),
  seasonalSuitability: z.number().min(0).max(100).describe('A score (0-100) indicating how suitable the current season is for this crop.'),
  profitPotential: z.string().describe("A textual description of the profit potential ('High', 'Medium', 'Low')."),
  reason: z.string().describe('A short reason why this crop is suggested.'),
  fertilizerRecommendation: FertilizerRecommendationSchema.describe('A recommendation for a fertilizer suitable for this crop.'),
});
export type CropSuggestion = z.infer<typeof CropSuggestionSchema>;

// Combined Output Schema
export const GetDetailedAnalysisOutputSchema = z.object({
    prediction: CropPredictionSchema.optional().describe('The detailed analysis for the specified crop. Only present if a cropName was provided in the input.'),
    suggestions: z.array(CropSuggestionSchema).optional().describe('A list of 3-5 profitable crop suggestions. Only present if no cropName was provided in the input.'),
});
export type GetDetailedAnalysisOutput = z.infer<typeof GetDetailedAnalysisOutputSchema>;
