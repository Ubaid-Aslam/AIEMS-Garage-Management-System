import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { StatusBadge } from "@/components/StatusBadge";

type JobCardStatus = "pending" | "in-progress" | "completed" | "warranty";

type JobCard = {
  id: string;
  repairOrderNumber: string;
  customerName: string;
  telephoneNumber: string;
  officeTelephone: string;
  date: string;
  model: string;
  regNo: string;
  vin: string;
  kmsReading: number;
  jobType: string;
  deliveryDate: string;
  deliveryTime: string;
  status: JobCardStatus;
};

const columns: { key: JobCardStatus; title: string; hint: string }[] = [
  { key: "pending", title: "Inspection Queue", hint: "Awaiting inspector inputs" },
  { key: "in-progress", title: "In Progress", hint: "Mechanics performing repairs" },
  { key: "completed", title: "Quality Check", hint: "Testing & ready for delivery" },
  { key: "warranty", title: "Warranty / Follow-up", hint: "Re-opened under warranty" },
];

const jobCards: JobCard[] = [
  {
    id: "JC-001",
    repairOrderNumber: "RO-20240115091500",
    customerName: "John Smith",
    telephoneNumber: "+971 50 112 3344",
    officeTelephone: "+971 4 556 7788",
    date: "2024-01-15",
    model: "Toyota Camry",
    regNo: "ABC 123",
    vin: "1HGCM82633A004352",
    kmsReading: 45210,
    jobType: "Engine Repair",
    deliveryDate: "2024-01-20",
    deliveryTime: "14:30",
    status: "in-progress",
  },
  {
    id: "JC-002",
    repairOrderNumber: "RO-20240115100100",
    customerName: "Sarah Johnson",
    telephoneNumber: "+971 50 221 4433",
    officeTelephone: "+971 4 889 0011",
    date: "2024-01-15",
    model: "Honda Civic",
    regNo: "XYZ 789",
    vin: "5NPEB4AC8BH123456",
    kmsReading: 60110,
    jobType: "Inspection",
    deliveryDate: "2024-01-18",
    deliveryTime: "11:00",
    status: "pending",
  },
  {
    id: "JC-003",
    repairOrderNumber: "RO-20240114083030",
    customerName: "Mike Davis",
    telephoneNumber: "+971 50 998 7766",
    officeTelephone: "+971 4 445 6677",
    date: "2024-01-14",
    model: "Ford Focus",
    regNo: "DEF 456",
    vin: "JH4KA9650MC012345",
    kmsReading: 51200,
    jobType: "Brake Replacement",
    deliveryDate: "2024-01-17",
    deliveryTime: "09:30",
    status: "completed",
  },
  {
    id: "JC-004",
    repairOrderNumber: "RO-20240114104512",
    customerName: "Lisa Brown",
    telephoneNumber: "+971 55 882 1144",
    officeTelephone: "+971 4 223 1144",
    date: "2024-01-14",
    model: "BMW X5",
    regNo: "GHI 321",
    vin: "WAUZZZ8K6CA098765",
    kmsReading: 28900,
    jobType: "Transmission",
    deliveryDate: "2024-01-21",
    deliveryTime: "16:15",
    status: "warranty",
  },
  {
    id: "JC-005",
    repairOrderNumber: "RO-20240113120045",
    customerName: "John Smith",
    telephoneNumber: "+971 50 112 3344",
    officeTelephone: "+971 4 556 7788",
    date: "2024-01-13",
    model: "Toyota Camry",
    regNo: "ABC 123",
    vin: "1HGCM82633A004352",
    kmsReading: 45210,
    jobType: "Oil Service",
    deliveryDate: "2024-01-13",
    deliveryTime: "17:45",
    status: "completed",
  },
];

const JobCards = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredJobCards = useMemo(() => {
    if (!searchQuery) {
      return jobCards;
    }

    const lower = searchQuery.toLowerCase();
    return jobCards.filter((job) =>
      [
        job.id,
        job.repairOrderNumber,
        job.customerName,
        job.model,
        job.regNo,
        job.vin,
        job.jobType,
      ]
        .join(" ")
        .toLowerCase()
        .includes(lower),
    );
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">AIEMS</p>
          <h1 className="text-3xl font-bold text-foreground mt-1">Job Cards</h1>
          <p className="text-muted-foreground mt-1">Visualize the live board and drill into inspection details.</p>
        </div>
        <Button onClick={() => navigate("/job-card/new")}>
          <Plus className="h-4 w-4 mr-2" />
          New Job Card
        </Button>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Job Cards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="Search by RO number, customer, VIN, model, or registration..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-xl"
          />
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((column) => {
          const columnJobs = filteredJobCards.filter((job) => job.status === column.key);

          return (
            <div key={column.key} className="bg-muted/40 border rounded-2xl p-4 flex flex-col gap-4 min-h-[480px]">
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{column.title}</h3>
                    <p className="text-xs text-muted-foreground">{column.hint}</p>
                  </div>
                  <Badge variant="secondary">{columnJobs.length}</Badge>
                </div>
              </div>
              <div className="space-y-4 flex-1">
                {columnJobs.length === 0 && (
                  <p className="text-sm text-muted-foreground border border-dashed rounded-lg p-4 text-center">
                    No job cards in this stage.
                  </p>
                )}
                {columnJobs.map((job) => (
                  <Card
                    key={job.id}
                    className="shadow-sm hover:shadow-md transition-all cursor-pointer border border-border/60"
                    onClick={() => navigate(`/job-cards/${job.id}`)}
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Job Card</p>
                          <h4 className="text-lg font-semibold text-foreground">{job.id}</h4>
                        </div>
                        <StatusBadge status={job.status} />
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Repair Order</span>
                          <span className="font-mono text-xs">{job.repairOrderNumber}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Customer</span>
                          <span>{job.customerName}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Telephone</span>
                          <span>{job.telephoneNumber}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Office Tel</span>
                          <span>{job.officeTelephone}</span>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-xs uppercase text-muted-foreground tracking-wide">Vehicle</p>
                        <div className="grid grid-cols-2 gap-3 text-muted-foreground">
                          <div>
                            <span className="block text-xs text-muted-foreground">Model</span>
                            <span className="font-medium text-foreground">{job.model}</span>
                          </div>
                          <div>
                            <span className="block text-xs text-muted-foreground">Reg. No.</span>
                            <span className="font-medium text-foreground">{job.regNo}</span>
                          </div>
                          <div>
                            <span className="block text-xs text-muted-foreground">VIN</span>
                            <span className="font-mono text-xs">{job.vin}</span>
                          </div>
                          <div>
                            <span className="block text-xs text-muted-foreground">KMS</span>
                            <span className="font-medium text-foreground">
                              {job.kmsReading.toLocaleString()} km
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Job Type</span>
                          <Badge variant="outline">{job.jobType}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Date</span>
                          <span>{job.date}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Delivery</span>
                          <span>
                            {job.deliveryDate} · {job.deliveryTime}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default JobCards;
