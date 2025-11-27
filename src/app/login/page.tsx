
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";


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

  const handleSendOtp = () => {
    toast({
      title: "OTP Sent",
      description: "An OTP has been sent to your mobile number.",
    });
    // Here you would add logic to show the OTP input field
  }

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
        <Tabs defaultValue="password">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="password">With Password</TabsTrigger>
                <TabsTrigger value="otp">With OTP</TabsTrigger>
            </TabsList>
            <TabsContent value="password">
                <CardContent className="grid gap-6 pt-6">
                    <div className="grid gap-2">
                        <Label htmlFor="mobile-password">Mobile Number</Label>
                        <Input id="mobile-password" type="tel" placeholder="e.g., 9876543210" required />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" required />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button className="w-full" onClick={handleLogin}>Log In</Button>
                </CardFooter>
            </TabsContent>
            <TabsContent value="otp">
                 <CardContent className="grid gap-6 pt-6">
                    <div className="grid gap-2">
                        <Label htmlFor="mobile-otp">Mobile Number</Label>
                        <Input id="mobile-otp" type="tel" placeholder="e.g., 9876543210" required />
                    </div>
                    {/* Add OTP input field here after sending */}
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button className="w-full" onClick={handleSendOtp}>Send OTP & Log In</Button>
                </CardFooter>
            </TabsContent>
        </Tabs>
        <CardFooter className="flex-col gap-4 border-t pt-6">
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
