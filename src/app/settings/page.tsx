
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";


export default function SettingsPage() {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
         <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Button>
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Manage your account and application settings.
          </p>
        </div>
      </div>

      <div className="grid gap-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Billing</CardTitle>
            <CardDescription>
              Manage your subscription and payment settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <div className="flex-1">
                <Label htmlFor="autopay-switch" className="font-medium">
                  Enable AutoPay
                </Label>
                <p className="text-sm text-muted-foreground">
                  Automatically renew your subscription. If turned off, your account
                  will be logged out upon subscription expiry.
                </p>
              </div>
              <Switch id="autopay-switch" defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Commission</CardTitle>
            <CardDescription>
              Set your default commission calculation method.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Commission settings form can go here */}
            <p className="text-sm text-muted-foreground">
              Commission settings are coming soon.
            </p>
          </CardContent>
        </Card>
        
         <Card>
          <CardHeader>
            <CardTitle className="font-headline">Security</CardTitle>
            <CardDescription>
              Manage your account security settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="pin-lock" className="flex-1">
                Enable PIN/Fingerprint Lock on Mobile
              </Label>
              <Switch id="pin-lock" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
