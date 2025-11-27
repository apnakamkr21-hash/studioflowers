"use client";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";

export default function NewSalePage() {
    
  const handleSave = () => {
    toast({
      title: "Sale Recorded",
      description: "The new sale has been recorded successfully.",
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Create New Sale
        </h1>
        <p className="text-muted-foreground">
          Record a sale to a vendor and automatically calculate your commission.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto w-full">
        <CardHeader>
          <CardTitle className="font-headline">Sale Details</CardTitle>
          <CardDescription>
            Enter the details for the sale to a vendor.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-4">
            <Label htmlFor="vendor">Vendor Name</Label>
            <Input id="vendor" placeholder="e.g., City Flowers Vendor" />
          </div>
          <div className="grid gap-4">
            <Label htmlFor="flower">Flower Type</Label>
            <Select>
              <SelectTrigger id="flower">
                <SelectValue placeholder="Select flower type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rose">Rose</SelectItem>
                <SelectItem value="marigold">Marigold</SelectItem>
                <SelectItem value="lily">Lily</SelectItem>
                <SelectItem value="jasmine">Jasmine</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="quantity">Quantity (kg)</Label>
              <Input id="quantity" type="number" placeholder="e.g., 5" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="rate">Sale Rate (per kg)</Label>
              <Input id="rate" type="number" placeholder="e.g., 180" />
            </div>
          </div>
           <div className="grid gap-2">
                <Label htmlFor="total">Total Sale Amount</Label>
                <Input id="total" type="text" value="Rs 0.00" disabled className="font-medium" />
            </div>
            
            <Separator />

            <div className="space-y-4 rounded-lg bg-secondary p-4">
                <h3 className="font-medium font-headline text-secondary-foreground">Commission Calculation</h3>
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Commission Type</span>
                    <span className="text-sm font-medium">Percentage (10%)</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Calculated Commission</span>
                    <span className="text-sm font-medium">Rs 0.00</span>
                </div>
            </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleSave}>Save Sale & Generate Bill</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
