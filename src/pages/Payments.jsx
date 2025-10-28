import { DollarSign, CreditCard, CheckCircle2 } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const payments = [
  { id: "PAY-001", invoice: "INV-001", client: "Acme Corp", amount: "$2,500.00", method: "Bank Transfer", date: "2024-01-15", status: "completed" },
  { id: "PAY-002", invoice: "INV-004", client: "Marketing Inc", amount: "$950.00", method: "PayPal", date: "2024-01-14", status: "completed" },
  { id: "PAY-003", invoice: "INV-006", client: "Enterprise Co", amount: "$5,500.00", method: "Stripe", date: "2024-01-13", status: "completed" },
  { id: "PAY-004", invoice: "INV-002", client: "Tech Solutions", amount: "$900.00", method: "Bank Transfer", date: "2024-01-12", status: "partial" },
  { id: "PAY-005", invoice: "INV-005", client: "Startup LLC", amount: "$4,100.00", method: "Manual", date: "2024-01-11", status: "pending" },
];

const statusVariants = {
  completed: "success",
  partial: "warning",
  pending: "secondary",
};

const Payments = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
        <p className="text-muted-foreground">Track and manage all payment transactions</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <StatsCard
          title="Total Received"
          value="$32,850"
          icon={DollarSign}
          variant="success"
        />
        <StatsCard
          title="Pending Payments"
          value="$4,100"
          icon={CreditCard}
          variant="warning"
        />
        <StatsCard
          title="Completed"
          value="85"
          icon={CheckCircle2}
          variant="default"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payment ID</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id}</TableCell>
                  <TableCell>{payment.invoice}</TableCell>
                  <TableCell>{payment.client}</TableCell>
                  <TableCell>{payment.method}</TableCell>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[payment.status]}>
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">{payment.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Payments;
