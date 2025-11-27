
'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Copy, CreditCard, Landmark, ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const plan = searchParams.get('plan') || 'N/A';
  const price = searchParams.get('price') || '0';
  const upiId = 'harshadshewale213@okhdfcbank';

  const upiData = `upi://pay?pa=${upiId}&pn=FlowerFlow&am=${price}&cu=INR`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(upiData)}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    toast({
      title: 'UPI ID Copied!',
      description: 'You can now paste it into your UPI app.',
    });
  };

  const handlePayment = () => {
    // Simulate a successful payment
    localStorage.setItem('subscription_status', 'active');
    router.push('/subscriptions/success');
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-background p-4">
        <div className="w-full max-w-md">
             <Button variant="ghost" onClick={() => router.back()} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>
        </div>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Complete Your Payment</CardTitle>
          <CardDescription>
            You are subscribing to the <span className="font-bold text-primary">{plan}</span> plan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-secondary rounded-lg text-center">
            <p className="text-muted-foreground">Amount to Pay</p>
            <p className="text-4xl font-bold font-headline">Rs{price}</p>
            <p className="text-xs text-muted-foreground mt-1">per month (auto-renews)</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium">Choose a Payment Method</h3>
            <Button variant="outline" className="w-full justify-start gap-4 h-14">
                <div className='w-6'>
                    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>UPI</title><path d="M13.256 5.378H9.362L4.08 17.52h3.914l.803-2.315h3.69l.803 2.315h3.914l-5.282-12.142zm-1.28 7.31H10.63l1.313-3.843 1.312 3.843zM24 17.52h-2.145v-5.072l-1.446 1.487-.92-1.314 2.768-2.67h1.743v7.568Z"/></svg>
                </div>
              <span>UPI (Google Pay, PhonePe, etc.)</span>
            </Button>
            <Card className="bg-background">
              <CardContent className="p-4 space-y-3">
                <p className="text-sm text-muted-foreground">
                  Scan the QR code or copy the UPI ID into your payment app.
                </p>
                <div className="flex justify-center">
                     <img src={qrCodeUrl} alt="UPI QR Code" className="rounded-md border p-1" />
                </div>
                <div className="relative">
                  <p className="p-2 bg-muted rounded-md text-center font-mono text-sm break-all">
                    {upiId}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8"
                    onClick={handleCopyUpi}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator />

          <div className="space-y-2">
             <Button variant="outline" className="w-full justify-start gap-4">
                <CreditCard />
              <span>Credit/Debit Card</span>
              <Badge variant="secondary" className="ml-auto">Coming Soon</Badge>
            </Button>
             <Button variant="outline" className="w-full justify-start gap-4">
                <Landmark />
              <span>Net Banking / Wallets</span>
              <Badge variant="secondary" className="ml-auto">Coming Soon</Badge>
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
            <Button className="w-full" onClick={handlePayment}>
                I have paid, Activate Subscription
            </Button>
            <p className="text-xs text-muted-foreground text-center">
                By clicking, you agree to enable auto-pay for your subscription.
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentPageContent />
    </Suspense>
  );
}
