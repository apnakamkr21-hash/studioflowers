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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";

const transactions = [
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
          <Button variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            Export
          </Button>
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
              {transactions.map((trx) => (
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
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
