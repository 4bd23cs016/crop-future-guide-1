/**
 * @fileOverview Zod schemas and TypeScript types for the identifyCrop flow.
 */

import {z} from 'genkit';

// Input Schema
export const IdentifyCropInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyCropInput = z.infer<typeof IdentifyCropInputSchema>;


// Output Schema
export const IdentifyCropOutputSchema = z.object({
    cropName: z.string().describe("The common name of the identified crop."),
    confidence: z.number().min(0).max(100).describe("A confidence score (0-100) for the identification."),
    isCrop: z.boolean().describe("Whether the image contains a recognizable crop."),
    notes: z.string().optional().describe("Any additional notes or observations about the identification.")
});
export type IdentifyCropOutput = z.infer<typeof IdentifyCropOutputSchema>;
