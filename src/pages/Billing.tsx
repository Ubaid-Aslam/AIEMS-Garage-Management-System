import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Receipt, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Billing = () => {
  const invoices = [
    { id: "INV-001", jobCard: "JC-001", customer: "John Smith", total: 1200, status: "paid" as const, date: "2024-01-15" },
    { id: "INV-002", jobCard: "JC-003", customer: "Mike Davis", total: 850, status: "paid" as const, date: "2024-01-14" },
    { id: "INV-003", jobCard: "JC-005", customer: "John Smith", total: 150, status: "paid" as const, date: "2024-01-13" },
    { id: "INV-004", jobCard: "JC-002", customer: "Sarah Johnson", total: 0, status: "pending" as const, date: "2024-01-15" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Billing & Invoices</h1>
        <p className="text-muted-foreground mt-1">Manage invoices and payments</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">$2,200</p>
            <p className="text-sm text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Paid Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-success">3</p>
            <p className="text-sm text-muted-foreground mt-1">Completed</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-warning">1</p>
            <p className="text-sm text-muted-foreground mt-1">Awaiting payment</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {invoices.map((invoice) => (
          <Card key={invoice.id} className="shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <Receipt className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">{invoice.id}</h3>
                    <Badge variant={invoice.status === "paid" ? "default" : "secondary"}>
                      {invoice.status === "paid" ? "Paid" : "Pending"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Job Card: {invoice.jobCard}</p>
                  <p className="text-sm text-muted-foreground">Customer: {invoice.customer}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right space-y-2">
                    <p className="text-sm text-muted-foreground">{invoice.date}</p>
                    <p className="text-xl font-semibold text-primary">
                      {invoice.total > 0 ? `$${invoice.total}` : "TBD"}
                    </p>
                  </div>
                  {invoice.status === "paid" && (
                    <Button variant="outline" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Billing;
