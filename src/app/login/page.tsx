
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
import { useRouter } from "next/navigation";
import Logo from "@/components/logo";
import { toast } from "@/hooks/use-toast";


export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    // In a real app, you'd validate credentials here.
    // For now, we'll simulate a successful login and set subscription status.
    localStorage.setItem('subscription_status', 'active');
    toast({
        title: "Login Successful",
        description: "Redirecting to your dashboard...",
    });
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
       <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="mx-auto w-fit mb-4">
                <Logo />
            </div>
            <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
            <CardDescription>
                Enter your credentials to access your dashboard.
            </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
            <div className="grid gap-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input id="mobile" type="tel" placeholder="e.g., 9876543210" required />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
            </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" onClick={handleLogin}>Log In</Button>
           <p className="text-xs text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/create-account" className="text-primary hover:underline">
                    Sign Up
                </Link>
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
