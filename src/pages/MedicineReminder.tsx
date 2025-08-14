import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Pill, Clock, AlertCircle, Plus, Bell } from "lucide-react";

export default function MedicineReminder() {
  const medications = [
    {
      id: "MED001",
      name: "Metformin 500mg",
      dosage: "1 tablet",
      frequency: "Twice daily",
      time: ["08:00 AM", "08:00 PM"],
      duration: "30 days",
      remaining: 25,
      nextDose: "08:00 PM",
      enabled: true
    },
    {
      id: "MED002",
      name: "Lisinopril 10mg",
      dosage: "1 tablet", 
      frequency: "Once daily",
      time: ["09:00 AM"],
      duration: "60 days",
      remaining: 45,
      nextDose: "09:00 AM",
      enabled: true
    },
    {
      id: "MED003",
      name: "Vitamin D3",
      dosage: "1 capsule",
      frequency: "Weekly",
      time: ["10:00 AM"],
      duration: "90 days",
      remaining: 80,
      nextDose: "Sunday 10:00 AM",
      enabled: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Medicine Reminder
          </h1>
          <p className="text-muted-foreground">
            Never miss your medication with smart WhatsApp reminders
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Your Medications</h2>
              <Button className="bg-gradient-primary hover:opacity-90">
                <Plus className="w-4 h-4 mr-2" />
                Add Medicine
              </Button>
            </div>

            <div className="space-y-4">
              {medications.map((medication) => (
                <Card key={medication.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 rounded-lg bg-gradient-primary/10">
                          <Pill className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl mb-1">{medication.name}</CardTitle>
                          <CardDescription>
                            {medication.dosage} • {medication.frequency}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch checked={medication.enabled} />
                        {medication.remaining <= 5 && (
                          <Badge variant="destructive">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Low Stock
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Next Dose</p>
                        <p className="font-medium flex items-center">
                          <Clock className="w-4 h-4 mr-1 text-primary" />
                          {medication.nextDose}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Pills Remaining</p>
                        <p className="font-medium">{medication.remaining} days</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Daily Schedule</p>
                      <div className="flex flex-wrap gap-2">
                        {medication.time.map((time, index) => (
                          <Badge key={index} variant="outline" className="font-mono">
                            {time}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-sm text-muted-foreground">
                        Duration: {medication.duration}
                      </span>
                      <div className="space-x-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="destructive" size="sm">Remove</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Reminder Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>WhatsApp Reminders</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex justify-between items-center">
                  <span>SMS Backup</span>
                  <Switch />
                </div>
                <div className="flex justify-between items-center">
                  <span>Email Notifications</span>
                  <Switch />
                </div>
                <Button variant="outline" className="w-full">
                  <Bell className="w-4 h-4 mr-2" />
                  Test Reminder
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Today's Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Medicines Due</span>
                  <span className="font-bold">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Completed</span>
                  <span className="font-bold">2</span>
                </div>
                <div className="flex justify-between">
                  <span>Pending</span>
                  <span className="font-bold">1</span>
                </div>
                <Button variant="secondary" className="w-full mt-4">
                  Mark as Taken
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}