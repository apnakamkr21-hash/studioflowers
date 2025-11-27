import PautiUploader from "./pauti-uploader";
import { Suspense } from "react";

function PautiUploadPageContent() {
  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          AI-Powered PAUTI Upload
        </h1>
        <p className="text-muted-foreground">
          Upload a photo of your PAUTI (bill), and our AI will automatically extract the details.
        </p>
      </div>
      <PautiUploader />
    </div>
  );
}

export default function PautiUploadPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PautiUploadPageContent />
    </Suspense>
  )
}
