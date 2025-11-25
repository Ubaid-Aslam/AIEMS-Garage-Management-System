import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, Search, Cog, Zap } from "lucide-react";

const Mechanics = () => {
  const mechanics = [
    { 
      id: 1, 
      name: "Ahmed Ali", 
      skills: ["Inspection", "Gearbox", "Engine"], 
      activeJobs: 3,
      completedJobs: 45
    },
    { 
      id: 2, 
      name: "Mohammed Hassan", 
      skills: ["Engine", "Electrical"], 
      activeJobs: 2,
      completedJobs: 38
    },
    { 
      id: 3, 
      name: "Omar Khalid", 
      skills: ["Inspection", "Engine"], 
      activeJobs: 4,
      completedJobs: 52
    },
    { 
      id: 4, 
      name: "Youssef Ibrahim", 
      skills: ["Gearbox", "Electrical"], 
      activeJobs: 1,
      completedJobs: 29
    },
  ];

  const skillIcons: Record<string, any> = {
    Inspection: Search,
    Gearbox: Cog,
    Engine: Wrench,
    Electrical: Zap,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mechanics</h1>
        <p className="text-muted-foreground mt-1">View and assign mechanics to jobs</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mechanics.map((mechanic) => (
          <Card key={mechanic.id} className="shadow-sm hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">{mechanic.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {mechanic.skills.map((skill) => {
                  const Icon = skillIcons[skill];
                  return (
                    <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                      <Icon className="h-3 w-3" />
                      {skill}
                    </Badge>
                  );
                })}
              </div>
              <div className="flex justify-between text-sm">
                <div>
                  <p className="text-muted-foreground">Active Jobs</p>
                  <p className="text-lg font-semibold text-primary">{mechanic.activeJobs}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Completed</p>
                  <p className="text-lg font-semibold text-success">{mechanic.completedJobs}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Mechanics;
