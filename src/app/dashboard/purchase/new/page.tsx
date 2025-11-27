
"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from 'next/navigation'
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
import { QrCode, UploadCloud } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const farmerOptions = [
  { value: "ram-singh", label: "Ram Singh" },
  { value: "shyam-farms", label: "Shyam Farms" },
  { value: "ganga-nursery", label: "Ganga Nursery" },
];

function NewPurchasePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [farmer, setFarmer] = useState("");
  const [flower, setFlower] = useState("");
  const [quantity, setQuantity] = useState('');
  const [rate, setRate] = useState('');
  const [total, setTotal] = useState('Rs 0.00');
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const farmerName = searchParams.get('farmerName');
    const quantityVal = searchParams.get('quantity');
    const rateVal = searchParams.get('rate');

    if (farmerName && farmerName !== 'N/A') {
      const farmerId = farmerName.toLowerCase().replace(/\s+/g, '-');
      setFarmer(farmerId);
    }
    if (quantityVal && quantityVal !== 'N/A') {
        const justNumber = quantityVal.match(/[\d.]+/);
        if(justNumber) setQuantity(justNumber[0]);
    }
    if (rateVal && rateVal !== 'N/A') {
       const justNumber = rateVal.match(/[\d.]+/);
       if(justNumber) setRate(justNumber[0]);
    }
  }, [searchParams]);

  useEffect(() => {
    const q = parseFloat(quantity);
    const r = parseFloat(rate);
    if (!isNaN(q) && !isNaN(r)) {
      const newTotal = q * r;
      setTotal(`Rs ${newTotal.toFixed(2)}`);
      setTotalAmount(newTotal);
    } else {
      setTotal('Rs 0.00');
      setTotalAmount(0);
    }
  }, [quantity, rate]);

  const handleQrScan = () => {
    setFarmer("ram-singh");
    toast({
      title: "QR Code Scanned",
      description: "Farmer 'Ram Singh' has been selected.",
    });
  };
  
  const handleSave = () => {
     if (!farmer || !flower || !quantity || !rate) {
        toast({
            title: "Missing Information",
            description: "Please fill out all fields before saving.",
            variant: "destructive"
        });
        return;
    }

    const existingTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const selectedFarmer = farmerOptions.find(f => f.value === farmer);

    const newTransaction = {
        id: `TRX${String(existingTransactions.length + 1).padStart(3, '0')}`,
        date: new Date().toISOString().split('T')[0],
        type: "Purchase",
        party: selectedFarmer?.label || 'Unknown Farmer',
        amount: totalAmount,
        status: "Completed",
    };

    const updatedTransactions = [...existingTransactions, newTransaction];
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    
    toast({
      title: "Purchase Saved",
      description: "The new purchase has been recorded successfully.",
    });

    router.push('/dashboard/history');
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Record New Purchase
        </h1>
        <p className="text-muted-foreground">
          Enter the details of the flower purchase from a farmer.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto w-full">
        <CardHeader>
          <CardTitle className="font-headline">Purchase Details</CardTitle>
          <CardDescription>
            You can also{" "}
            <Link href="/dashboard/pauti-upload" className="text-primary underline">
              upload a PAUTI
            </Link>{" "}
            to fill this automatically.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-4">
            <Label htmlFor="farmer">Farmer</Label>
            <div className="flex gap-2">
              <Select value={farmer} onValueChange={setFarmer}>
                <SelectTrigger id="farmer">
                  <SelectValue placeholder="Select a farmer" />
                </SelectTrigger>
                <SelectContent>
                  {farmerOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" onClick={handleQrScan} aria-label="Scan Farmer QR Code">
                <QrCode className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="grid gap-4">
            <Label htmlFor="flower">Flower Type</Label>
            <Select value={flower} onValueChange={setFlower}>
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
              <Input id="quantity" type="number" placeholder="e.g., 10" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="rate">Rate (per kg)</Label>
              <Input id="rate" type="number" placeholder="e.g., 150" value={rate} onChange={(e) => setRate(e.target.value)} />
            </div>
          </div>
           <div className="grid gap-2">
                <Label htmlFor="total">Total Amount</Label>
                <Input id="total" type="text" value={total} disabled className="font-medium" />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="pauti-photo">PAUTI Photo (Optional)</Label>
                <Button variant="outline" asChild>
                    <label htmlFor="pauti-upload-input" className="cursor-pointer">
                        <UploadCloud className="mr-2 h-4 w-4" />
                        Attach Photo
                        <input id="pauti-upload-input" type="file" className="sr-only" />
                    </label>
                </Button>
            </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleSave}>Save Purchase</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function NewPurchasePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NewPurchasePageContent />
    </Suspense>
  )
}
