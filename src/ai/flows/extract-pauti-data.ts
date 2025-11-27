'use server';
/**
 * @fileOverview Extracts data from a PAUTI (bill) photo using AI.
 *
 * - extractPautiData - A function that handles the PAUTI data extraction process.
 * - ExtractPautiDataInput - The input type for the extractPautiData function.
 * - ExtractPautiDataOutput - The return type for the extractPautiData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractPautiDataInputSchema = z.object({
  pautiPhotoDataUri: z
    .string()
    .describe(
      "A photo of a PAUTI (bill), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractPautiDataInput = z.infer<typeof ExtractPautiDataInputSchema>;

const ExtractPautiDataOutputSchema = z.object({
  rate: z.string().describe('The rate of the flowers.'),
  quantity: z.string().describe('The quantity of the flowers.'),
  farmerName: z.string().describe('The name of the farmer.'),
});
export type ExtractPautiDataOutput = z.infer<typeof ExtractPautiDataOutputSchema>;

export async function extractPautiData(input: ExtractPautiDataInput): Promise<ExtractPautiDataOutput> {
  return extractPautiDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractPautiDataPrompt',
  input: {schema: ExtractPautiDataInputSchema},
  output: {schema: ExtractPautiDataOutputSchema},
  prompt: `You are an expert data extractor specializing in PAUTI (bill) documents related to flower purchases. Extract rate, quantity, and farmer name from the PAUTI. If information is not present, use 'N/A'.

Use the following as the primary source of information about the PAUTI.

Photo: {{media url=pautiPhotoDataUri}}`,
});

const extractPautiDataFlow = ai.defineFlow(
  {
    name: 'extractPautiDataFlow',
    inputSchema: ExtractPautiDataInputSchema,
    outputSchema: ExtractPautiDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
