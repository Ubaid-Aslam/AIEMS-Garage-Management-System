import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, FileText } from "lucide-react";

const Purchasing = () => {
  const purchases = [
    { id: 1, purchaser: "Admin", supplier: "AutoParts Inc", items: "Oil Filters x 50", cost: 1250, date: "2024-01-15" },
    { id: 2, purchaser: "Supervisor", supplier: "Brake Masters", items: "Brake Pads x 30", cost: 3600, date: "2024-01-14" },
    { id: 3, purchaser: "Admin", supplier: "Engine Supplies", items: "Air Filters x 60", cost: 2100, date: "2024-01-13" },
    { id: 4, purchaser: "Admin", supplier: "Parts Warehouse", items: "Spark Plugs x 100", cost: 4500, date: "2024-01-12" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Purchasing</h1>
          <p className="text-muted-foreground mt-1">Track purchases and supplier invoices</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Purchase
        </Button>
      </div>

      <div className="space-y-4">
        {purchases.map((purchase) => (
          <Card key={purchase.id} className="shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">{purchase.supplier}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">Purchaser: {purchase.purchaser}</p>
                  <p className="text-sm font-medium text-foreground">{purchase.items}</p>
                </div>
                <div className="text-right space-y-2">
                  <p className="text-sm text-muted-foreground">{purchase.date}</p>
                  <p className="text-xl font-semibold text-primary">${purchase.cost}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Purchasing;
