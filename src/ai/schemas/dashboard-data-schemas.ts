/**
 * @fileOverview Zod schemas and TypeScript types for the getDashboardData flow.
 */

import {z} from 'genkit';

// Input Schema
export const GetDashboardDataInputSchema = z.object({
  cropName: z.string().describe('The name of the crop.'),
  location: z.string().describe('The location in India (district/state).'),
  landSize: z.number().describe('The size of the land in hectares.'),
});
export type GetDashboardDataInput = z.infer<typeof GetDashboardDataInputSchema>;

// Output Schemas for each section
export const PredictCropPriceOutputSchema = z.object({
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

export const RegionalMarketAnalysisOutputSchema = z.object({
  analysis: z
    .array(CropAnalysisSchema)
    .describe('An array of crop analysis objects for the specified region.'),
});
export type RegionalMarketAnalysisOutput = z.infer<typeof RegionalMarketAnalysisOutputSchema>;

export const SuggestOptimalCropOutputSchema = z.object({
  suggestedCrop: z.string().describe('The name of the suggested optimal crop.'),
  reason: z.string().describe('The reason for suggesting the optimal crop, based on market trends and local activities in India.'),
});
export type SuggestOptimalCropOutput = z.infer<typeof SuggestOptimalCropOutputSchema>;

// Combined Output Schema
export const GetDashboardDataOutputSchema = z.object({
    pricePrediction: PredictCropPriceOutputSchema,
    regionalAnalysis: RegionalMarketAnalysisOutputSchema,
    optimalCrop: SuggestOptimalCropOutputSchema,
});
export type GetDashboardDataOutput = z.infer<typeof GetDashboardDataOutputSchema>;
