
'use server';

import { extractPautiData } from '@/ai/flows/extract-pauti-data';
import { z } from 'zod';

const PautiUploadSchema = z.object({
  pautiPhotoDataUri: z.string().url(),
});

export async function extractDataFromPauti(pautiPhotoDataUri: string) {
  try {
    const validatedInput = PautiUploadSchema.parse({ pautiPhotoDataUri });
    const result = await extractPautiData(validatedInput);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error extracting PAUTI data:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Invalid input data.' };
    }
    return { success: false, error: 'Failed to extract data from the image. Please try again.' };
  }
}
