
"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import Logo from "@/components/logo";
import { ArrowLeft } from "lucide-react";

export default function CreateAccountPage() {
    const router = useRouter();

    const handleCreateAccount = () => {
        // Here you would typically handle form validation and submission
        toast({
            title: "Account Creation Successful!",
            description: "You can now log in with your new account.",
        });
        // Redirect to login or dashboard after a delay
        setTimeout(() => router.push('/login'), 2000);
    }

  return (
    <div className="flex flex-col items-center min-h-screen bg-background p-4">
        <div className="w-full max-w-md">
            <Button variant="ghost" onClick={() => router.back()} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>
        </div>
       <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="mx-auto w-fit mb-4">
                <Logo />
            </div>
            <CardTitle className="font-headline text-2xl">Create Your Account</CardTitle>
            <CardDescription>
                Join FlowerFlow to streamline your business.
            </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
            <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="e.g., Ramesh Kumar" />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input id="mobile" type="tel" placeholder="e.g., 9876543210" />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="aadhaar">Aadhaar Number</Label>
                <Input id="aadhaar" type="number" placeholder="e.g., 1234 5678 9012" />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="location">Location (City)</Label>
                <Input id="location" placeholder="e.g., Pune" />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="market">Preferred Market</Label>
                <Input id="market" placeholder="e.g., Gultekdi Mandi, Pune" />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="password">Set Password</Label>
                <Input id="password" type="password" />
            </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" onClick={handleCreateAccount}>Create Account</Button>
           <p className="text-xs text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline">
                    Log In
                </Link>
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
