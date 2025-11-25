import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatInTimeZone } from "date-fns-tz";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSettings } from "@/context/SettingsContext";

const TIME_ZONE_MAP: Record<string, string> = {
  "asia-dubai": "Asia/Dubai",
};

const resolveTimeZone = (timeZone: "local" | "asia-dubai") => {
  if (timeZone === "asia-dubai") {
    return TIME_ZONE_MAP[timeZone];
  }
  return Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC";
};

const generateRepairOrderNumber = (timeZoneId: string) => {
  return `RO-${formatInTimeZone(new Date(), timeZoneId, "yyyyMMddHHmmss")}`;
};

const NewJobCard = () => {
  const navigate = useNavigate();
  const { timeZone } = useSettings();
  const timeZoneId = useMemo(() => resolveTimeZone(timeZone), [timeZone]);
  const repairOrderNumber = useMemo(() => generateRepairOrderNumber(timeZoneId), [timeZoneId]);
  const systemDate = useMemo(() => formatInTimeZone(new Date(), timeZoneId, "yyyy-MM-dd"), [timeZoneId]);
  const systemTime = useMemo(() => formatInTimeZone(new Date(), timeZoneId, "HH:mm"), [timeZoneId]);
  const [isDateDirty, setIsDateDirty] = useState(false);

  const [formData, setFormData] = useState({
    customerName: "",
    telephoneNumber: "",
    deliveryDate: "",
    jobType: "",
    vin: "",
    officeTelephone: "",
    deliveryTime: "",
    date: systemDate,
    model: "",
    regNo: "",
    kmsReading: "",
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    if (field === "date") {
      setIsDateDirty(true);
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (!isDateDirty) {
      setFormData((prev) => ({ ...prev, date: systemDate }));
    }
  }, [systemDate, isDateDirty]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Job card created successfully and queued for processing.");
    navigate("/job-cards");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">AIEMS</p>
          <h1 className="text-3xl font-bold text-foreground mt-1">Create Job Card</h1>
          <p className="text-muted-foreground mt-2">Log inspection details and auto-generated repair order information.</p>
        </div>
        <Button variant="outline" onClick={() => navigate("/job-cards")}>
          View Job Board
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label>Repair Order Number</Label>
              <Input value={repairOrderNumber} readOnly />
            </div>
            <div className="space-y-2">
              <Label>System Date</Label>
              <Input value={systemDate} readOnly />
            </div>
            <div className="space-y-2">
              <Label>System Time</Label>
              <Input value={systemTime} readOnly />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Inspector Details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="customerName">Customer Name</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => handleChange("customerName", e.target.value)}
                placeholder="Enter customer name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telephoneNumber">Telephone Number</Label>
              <Input
                id="telephoneNumber"
                type="tel"
                value={formData.telephoneNumber}
                onChange={(e) => handleChange("telephoneNumber", e.target.value)}
                placeholder="+971 50 123 4567"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="officeTelephone">Office Telephone</Label>
              <Input
                id="officeTelephone"
                type="tel"
                value={formData.officeTelephone}
                onChange={(e) => handleChange("officeTelephone", e.target.value)}
                placeholder="+971 4 123 4567"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobType">Job Type</Label>
              <Input
                id="jobType"
                value={formData.jobType}
                onChange={(e) => handleChange("jobType", e.target.value)}
                placeholder="Inspection / Engine / Electrical"
                required
              />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Vehicle Details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <Input
                id="model"
                value={formData.model}
                onChange={(e) => handleChange("model", e.target.value)}
                placeholder="Toyota Camry"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="regNo">Reg. No.</Label>
              <Input
                id="regNo"
                value={formData.regNo}
                onChange={(e) => handleChange("regNo", e.target.value.toUpperCase())}
                placeholder="ABC 1234"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vin">VIN No.</Label>
              <Input
                id="vin"
                value={formData.vin}
                onChange={(e) => handleChange("vin", e.target.value.toUpperCase())}
                placeholder="1HGCM82633A123456"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kmsReading">KMS Reading</Label>
              <Input
                id="kmsReading"
                type="number"
                value={formData.kmsReading}
                onChange={(e) => handleChange("kmsReading", e.target.value)}
                placeholder="45210"
                required
              />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Delivery & Scheduling</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleChange("date", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryDate">Delivery Date</Label>
              <Input
                id="deliveryDate"
                type="date"
                value={formData.deliveryDate}
                onChange={(e) => handleChange("deliveryDate", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryTime">Delivery Time</Label>
              <Input
                id="deliveryTime"
                type="time"
                value={formData.deliveryTime}
                onChange={(e) => handleChange("deliveryTime", e.target.value)}
                required
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit">Create Job Card</Button>
        </div>
      </form>
    </div>
  );
};

export default NewJobCard;

