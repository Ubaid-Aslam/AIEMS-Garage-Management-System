import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Warranty = () => {
  const warranties = [
    { jobCard: "JC-001", customer: "John Smith", vehicle: "Toyota Camry - ABC 123", expiryDate: "2024-02-15", daysLeft: 31, status: "active" as const },
    { jobCard: "JC-003", customer: "Mike Davis", vehicle: "Ford Focus - DEF 456", expiryDate: "2024-02-14", daysLeft: 30, status: "active" as const },
    { jobCard: "JC-004", customer: "Lisa Brown", vehicle: "BMW X5 - GHI 321", expiryDate: "2024-02-14", daysLeft: 30, status: "claimed" as const },
    { jobCard: "JC-005", customer: "John Smith", vehicle: "Toyota Camry - ABC 123", expiryDate: "2024-02-13", daysLeft: 29, status: "active" as const },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Warranty Management</h1>
        <p className="text-muted-foreground mt-1">Track and manage warranty claims</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Warranties</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">3</p>
            <p className="text-sm text-muted-foreground mt-1">Within coverage period</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Claimed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-warning">1</p>
            <p className="text-sm text-muted-foreground mt-1">Currently being processed</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-destructive">0</p>
            <p className="text-sm text-muted-foreground mt-1">Within 7 days</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {warranties.map((warranty) => (
          <Card key={warranty.jobCard} className="shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-accent" />
                    <h3 className="text-lg font-semibold text-foreground">{warranty.jobCard}</h3>
                    <Badge variant={warranty.status === "active" ? "default" : "secondary"}>
                      {warranty.status === "active" ? "Active" : "Claimed"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{warranty.customer}</p>
                  <p className="text-sm text-muted-foreground">{warranty.vehicle}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-warning" />
                    <span className="text-muted-foreground">
                      Expires on {warranty.expiryDate} ({warranty.daysLeft} days left)
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {warranty.status === "active" && (
                    <Button variant="outline">Reopen Job</Button>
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

export default Warranty;
