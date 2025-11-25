import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useSettings } from "@/context/SettingsContext";

const Settings = () => {
  const { timeZone, updateTimeZone } = useSettings();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">AIEMS</p>
        <h1 className="text-3xl font-bold text-foreground mt-1">System Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure how timestamps, forms, and job cards behave across the platform.
        </p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Time Configuration</CardTitle>
          <CardDescription>Choose what time zone is used for system date/time fields.</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            defaultValue={timeZone}
            onValueChange={(value: "local" | "asia-dubai") => updateTimeZone(value)}
            className="space-y-4"
          >
            <Label className="flex items-start gap-4 cursor-pointer">
              <RadioGroupItem value="asia-dubai" className="mt-1" />
              <div>
                <p className="text-base font-semibold text-foreground">Gulf Standard Time (UTC+4)</p>
                <p className="text-sm text-muted-foreground">
                  Uses Asia/Dubai timezone. Recommended for AIEMS operations and required for Gulf-compliant job
                  cards.
                </p>
              </div>
            </Label>
            <Separator />
            <Label className="flex items-start gap-4 cursor-pointer">
              <RadioGroupItem value="local" className="mt-1" />
              <div>
                <p className="text-base font-semibold text-foreground">Use Local Browser Time</p>
                <p className="text-sm text-muted-foreground">
                  Mirrors the operator&apos;s device clock. Helpful for distributed teams outside the Gulf.
                </p>
              </div>
            </Label>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;

