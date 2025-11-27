"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { UploadCloud, Loader, AlertCircle, FileText, Wand2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { extractDataFromPauti } from "@/lib/actions";
import { type ExtractPautiDataOutput } from "@/ai/flows/extract-pauti-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function PautiUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [extractedData, setExtractedData] = useState<ExtractPautiDataOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();

  const placeholderImage = PlaceHolderImages.find(img => img.id === 'pauti-upload-placeholder');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setExtractedData(null);
      setError(null);
      setSuccess(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleExtractData = async () => {
    if (!file || !previewUrl) {
      toast({
        title: "No file selected",
        description: "Please select an image file to upload.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(null);
    setExtractedData(null);

    try {
      const result = await extractDataFromPauti(previewUrl);
      if (result.success && result.data) {
        setExtractedData(result.data);
        setSuccess("Data has been extracted from the PAUTI.");
      } else {
        setError(result.error || 'An unknown error occurred.');
        toast({
            title: "Extraction Failed",
            description: result.error || 'An unknown error occurred.',
            variant: "destructive",
        });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to communicate with the server.";
      setError(errorMessage);
       toast({
        title: "Extraction Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleUseData = () => {
    if (extractedData) {
      const query = new URLSearchParams({
        farmerName: extractedData.farmerName,
        quantity: extractedData.quantity,
        rate: extractedData.rate,
      }).toString();
      router.push(`/dashboard/purchase/new?${query}`);
    }
  };

  const currentImage = previewUrl || placeholderImage?.imageUrl || "";

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <UploadCloud className="w-6 h-6" />
            Upload Your PAUTI
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center">
            <div className="w-full aspect-video relative rounded-lg border-2 border-dashed border-muted-foreground/50 flex items-center justify-center overflow-hidden">
                <Image
                    src={currentImage}
                    alt="PAUTI preview"
                    fill
                    className="object-contain"
                    data-ai-hint={placeholderImage?.imageHint}
                />
            </div>
          <input
            type="file"
            id="pauti-upload"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
          <div className="flex w-full gap-2">
            <Button asChild variant="outline" className="flex-1">
                <label htmlFor="pauti-upload">
                    {file ? 'Change Image' : 'Select Image'}
                </label>
            </Button>
            <Button onClick={handleExtractData} disabled={!file || isLoading} className="flex-1">
              {isLoading ? (
                <>
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                  Extracting...
                </>
              ) : (
                 <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Extract Data
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <FileText className="w-6 h-6" />
            Extracted Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Extraction Failed</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          
          {success && !extractedData && (
             <Alert variant="default" className="bg-green-100 border-green-200 text-green-900 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200 [&>svg]:text-green-600 dark:[&>svg]:text-green-400">
              <CheckCircle className="h-4 w-4" />
              <AlertTitle>Extraction Successful</AlertTitle>
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          {extractedData && (
            <div className="space-y-4">
               {success && (
                <Alert variant="default" className="bg-green-100 border-green-200 text-green-900 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200 [&>svg]:text-green-600 dark:[&>svg]:text-green-400">
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle>Extraction Successful</AlertTitle>
                    <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}
              <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <span className="text-muted-foreground">Farmer Name</span>
                <span className="font-medium">{extractedData.farmerName}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-medium">{extractedData.quantity}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <span className="text-muted-foreground">Rate</span>
                <span className="font-medium">{extractedData.rate}</span>
              </div>
              <Button onClick={handleUseData} className="w-full mt-4">
                Use this Data
              </Button>
            </div>
          )}

          {!isLoading && !extractedData && !error && (
            <div className="text-center text-muted-foreground py-10">
              <p>Upload a PAUTI image and click "Extract Data" to see the results here.</p>
            </div>
          )}

          {isLoading && (
            <div className="text-center text-muted-foreground py-10 flex flex-col items-center gap-2">
              <Loader className="h-8 w-8 animate-spin text-primary" />
              <p>AI is analyzing your document...</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
