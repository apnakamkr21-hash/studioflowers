
"use client";

import { useState, useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileDown, FileText, Sheet, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const initialTransactions = [
  {
    id: "TRX001",
    date: "2023-06-23",
    type: "Purchase",
    party: "Ram Singh",
    amount: 5250.0,
    status: "Completed",
  },
  {
    id: "TRX002",
    date: "2023-06-23",
    type: "Sale",
    party: "City Flowers Vendor",
    amount: 7500.0,
    status: "Completed",
  },
  {
    id: "TRX003",
    date: "2023-06-22",
    type: "Purchase",
    party: "Shyam Farms",
    amount: 3800.0,
    status: "Completed",
  },
  {
    id: "TRX004",
    date: "2023-06-21",
    type: "Sale",
    party: "Wedding Planners Inc.",
    amount: 12000.0,
    status: "Pending",
  },
  {
    id: "TRX005",
    date: "2023-06-20",
    type: "Purchase",
    party: "Ganga Nursery",
    amount: 8100.0,
    status: "Completed",
  },
  {
    id: "TRX006",
    date: "2023-06-20",
    type: "Sale",
    party: "Local Seller Raju",
    amount: 4200.0,
    status: "Cancelled",
  },
];

export default function HistoryPage() {
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    const storedTransactions = localStorage.getItem('transactions');
    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions));
    } else {
      setTransactions(initialTransactions);
      localStorage.setItem('transactions', JSON.stringify(initialTransactions));
    }
  }, []);

  const handleExport = (format: 'PDF' | 'Excel') => {
    if (format === 'Excel') {
      downloadCsv();
    } else if (format === 'PDF') {
      downloadPdf();
    }
  };

  const downloadCsv = () => {
    const headers = ['Date', 'Type', 'Farmer/Vendor', 'Status', 'Amount (Rs)'];
    const rows = transactions.map(trx => 
      [trx.date, trx.type, trx.party, trx.status, trx.amount.toFixed(2)].join(',')
    );
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows].join('\n');
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transaction_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Exporting Transactions",
      description: "Your transaction history has been downloaded as a CSV file.",
    });
  };

  const downloadPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Transaction History", 14, 22);
    
    autoTable(doc, {
      head: [['Date', 'Type', 'Farmer/Vendor', 'Status', 'Amount (Rs)']],
      body: transactions.map(trx => [trx.date, trx.type, trx.party, trx.status, `Rs${trx.amount.toFixed(2)}`]),
      startY: 30,
    });

    doc.save("transaction_history.pdf");
    toast({
      title: "Exporting Transactions",
      description: "Your transaction history has been downloaded as a PDF file.",
    });
  };

  const clearHistory = () => {
    localStorage.removeItem('transactions');
    setTransactions(initialTransactions);
    localStorage.setItem('transactions', JSON.stringify(initialTransactions));
    toast({
        title: "History Cleared",
        description: "Transaction history has been reset to the default."
    })
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Transaction History
        </h1>
        <p className="text-muted-foreground">
          View and manage all your past transactions.
        </p>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">All Transactions</CardTitle>
            <CardDescription>
              A log of all your purchases and sales.
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="destructive" size="icon" onClick={clearHistory}>
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Clear History</span>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline">
                  <FileDown className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Choose Export Format</AlertDialogTitle>
                  <AlertDialogDescription>
                    Select the format you want to download your transaction history in.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                   <AlertDialogAction asChild>
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleExport('PDF')}>
                          <FileText className="h-6 w-6" />
                          <span>Download as PDF</span>
                      </Button>
                   </AlertDialogAction>
                   <AlertDialogAction asChild>
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleExport('Excel')}>
                          <Sheet className="h-6 w-6" />
                          <span>Download as Excel</span>
                      </Button>
                    </AlertDialogAction>
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Farmer/Vendor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length > 0 ? transactions.map((trx) => (
                <TableRow key={trx.id}>
                  <TableCell>{trx.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={trx.type === "Purchase" ? "secondary" : "outline"}
                    >
                      {trx.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{trx.party}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        trx.status === "Completed"
                          ? "default"
                          : trx.status === "Pending"
                          ? "secondary"
                          : "destructive"
                      }
                      className={trx.status === "Completed" ? "bg-green-600/20 text-green-800 border-transparent" : ""}
                    >
                      {trx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    Rs{trx.amount.toFixed(2)}
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">
                    No transactions yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
