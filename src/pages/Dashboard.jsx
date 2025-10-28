import { FileText, DollarSign, Clock, AlertCircle, BarChart3 } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const recentInvoices = [
  { id: "INV-001", client: "Acme Corp", amount: "$2,500.00", status: "paid", date: "2024-01-15" },
  { id: "INV-002", client: "Tech Solutions", amount: "$1,800.00", status: "pending", date: "2024-01-14" },
  { id: "INV-003", client: "Design Co", amount: "$3,200.00", status: "overdue", date: "2024-01-10" },
  { id: "INV-004", client: "Marketing Inc", amount: "$950.00", status: "paid", date: "2024-01-12" },
  { id: "INV-005", client: "Startup LLC", amount: "$4,100.00", status: "pending", date: "2024-01-13" },
];

const statusVariants = {
  paid: "success",
  pending: "warning",
  overdue: "destructive",
};

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your invoice overview.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Invoices"
          value="124"
          icon={FileText}
          trend={{ direction: "up", value: "12% from last month" }}
          variant="default"
        />
        <StatsCard
          title="Total Revenue"
          value="$45,231"
          icon={DollarSign}
          trend={{ direction: "up", value: "8% from last month" }}
          variant="success"
        />
        <StatsCard
          title="Pending Payments"
          value="$12,450"
          icon={Clock}
          trend={{ direction: "down", value: "3% from last month" }}
          variant="warning"
        />
        <StatsCard
          title="Overdue Invoices"
          value="8"
          icon={AlertCircle}
          trend={{ direction: "up", value: "2 new this week" }}
          variant="destructive"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-2">
                <BarChart3 className="h-12 w-12 mx-auto opacity-50" />
                <p>Chart visualization coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Invoices</CardTitle>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell>{invoice.client}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[invoice.status]}>
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">{invoice.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
