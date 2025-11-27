
'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Loader } from 'lucide-react';
import Link from 'next/link';

export default function SubscriptionSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 3000); // Redirect after 3 seconds

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-green-100 rounded-full p-3 w-fit">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <CardTitle className="font-headline text-2xl mt-4">Subscription Activated!</CardTitle>
          <CardDescription>
            Welcome to FlowerFlow! Your access has been unlocked.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            You will be automatically redirected to your dashboard shortly.
          </p>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
             <Loader className="h-4 w-4 animate-spin" />
             <span>Redirecting...</span>
          </div>
        </CardContent>
         <CardContent>
            <Button asChild className="w-full">
                <Link href="/dashboard">Go to Dashboard Now</Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
