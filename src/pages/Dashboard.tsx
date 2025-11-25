import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ClipboardList, 
  Search, 
  Wrench, 
  TestTube, 
  Shield,
  Plus,
  Users,
  Package
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { StatusBadge } from "@/components/StatusBadge";

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { title: "Active Jobs", value: 12, icon: ClipboardList, description: "Jobs in progress" },
    { title: "Awaiting Inspection", value: 5, icon: Search, description: "Pending review" },
    { title: "In Fixing", value: 8, icon: Wrench, description: "Currently repairing" },
    { title: "In Testing", value: 3, icon: TestTube, description: "Quality check" },
    { title: "Warranty Returns", value: 2, icon: Shield, description: "Active warranties" },
  ];

  const recentJobs = [
    { id: "JC-001", customer: "John Smith", vehicle: "Toyota Camry - ABC 123", status: "in-progress" as const, date: "2024-01-15" },
    { id: "JC-002", customer: "Sarah Johnson", vehicle: "Honda Civic - XYZ 789", status: "pending" as const, date: "2024-01-15" },
    { id: "JC-003", customer: "Mike Davis", vehicle: "Ford Focus - DEF 456", status: "completed" as const, date: "2024-01-14" },
    { id: "JC-004", customer: "Lisa Brown", vehicle: "BMW X5 - GHI 321", status: "warranty" as const, date: "2024-01-14" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your garage overview.</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => navigate("/customers")} variant="outline">
            <Users className="h-4 w-4 mr-2" />
            Add Customer
          </Button>
          <Button onClick={() => navigate("/spare-parts")} variant="outline">
            <Package className="h-4 w-4 mr-2" />
            Add Spare Item
          </Button>
          <Button onClick={() => navigate("/job-card/new")}>
            <Plus className="h-4 w-4 mr-2" />
            New Job Card
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Job Cards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/job-cards/${job.id}`)}
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">{job.id}</p>
                    <p className="text-sm text-muted-foreground">{job.customer}</p>
                    <p className="text-sm text-muted-foreground">{job.vehicle}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={job.status} />
                    <p className="text-xs text-muted-foreground">{job.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Today's Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: "10:30 AM", action: "New job card created", user: "Supervisor" },
                { time: "09:15 AM", action: "Vehicle inspection completed", user: "Mechanic 1" },
                { time: "08:45 AM", action: "Spare parts ordered", user: "Admin" },
                { time: "08:00 AM", action: "Warranty claim reopened", user: "Supervisor" },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{activity.time}</span>
                      <span>•</span>
                      <span>{activity.user}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
