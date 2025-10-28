import { TrendingUp, Users, FileText, DollarSign } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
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

const topClients = [
  { name: "Design Co", invoices: 15, revenue: "$42,100", growth: "+15%" },
  { name: "Startup LLC", invoices: 10, revenue: "$32,800", growth: "+8%" },
  { name: "Acme Corp", invoices: 12, revenue: "$28,400", growth: "+12%" },
  { name: "Tech Solutions", invoices: 8, revenue: "$15,200", growth: "+5%" },
  { name: "Marketing Inc", invoices: 6, revenue: "$9,500", growth: "-2%" },
];

const Reports = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">Analyze your business performance</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value="$127,900"
          icon={DollarSign}
          trend={{ direction: "up", value: "18% from last year" }}
          variant="success"
        />
        <StatsCard
          title="Active Clients"
          value="45"
          icon={Users}
          trend={{ direction: "up", value: "12% from last year" }}
          variant="default"
        />
        <StatsCard
          title="Total Invoices"
          value="324"
          icon={FileText}
          variant="default"
        />
        <StatsCard
          title="Average Invoice"
          value="$2,845"
          icon={TrendingUp}
          trend={{ direction: "up", value: "5% increase" }}
          variant="success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-2">
                <TrendingUp className="h-12 w-12 mx-auto opacity-50" />
                <p>Monthly revenue chart visualization</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead className="text-center">Invoices</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="text-right">Growth</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topClients.map((client) => (
                  <TableRow key={client.name}>
                    <TableCell className="font-medium">{client.name}</TableCell>
                    <TableCell className="text-center">{client.invoices}</TableCell>
                    <TableCell className="text-right font-medium">{client.revenue}</TableCell>
                    <TableCell className={`text-right font-medium ${
                      client.growth.startsWith("+") ? "text-success" : "text-destructive"
                    }`}>
                      {client.growth}
                    </TableCell>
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

export default Reports;
