import { useState } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Pill, Clock, AlertCircle, Plus, Bell, Edit, Trash2, Calendar } from "lucide-react";
import { AddMedicineModal } from "@/components/medicine/AddMedicineModal-new";
import { useMedicineReminders } from "@/hooks/useMedicineReminders";
import { useToast } from "@/hooks/use-toast";

export default function MedicineReminder() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { medications, loading, updateMedicine, deleteMedicine } = useMedicineReminders();
  const { toast } = useToast();

  const handleToggleReminder = async (medicineId: string, enabled: boolean) => {
    const success = await updateMedicine(medicineId, { is_active: enabled });
    if (success) {
      toast({
        title: 'Success',
        description: `Reminder ${enabled ? 'enabled' : 'disabled'} successfully`,
      });
    }
  };

  const handleDeleteMedicine = async (medicineId: string) => {
    if (window.confirm('Are you sure you want to delete this medicine reminder?')) {
      const success = await deleteMedicine(medicineId);
      if (success) {
        toast({
          title: 'Success',
          description: 'Medicine reminder deleted successfully',
        });
      }
    }
  };

  const getFrequencyBadgeColor = (frequency: string) => {
    switch (frequency) {
      case 'once_daily': return 'bg-green-500';
      case 'twice_daily': return 'bg-blue-500';
      case 'three_times_daily': return 'bg-purple-500';
      case 'as_needed': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const formatFrequency = (frequency: string) => {
    switch (frequency) {
      case 'once_daily': return 'Once Daily';
      case 'twice_daily': return 'Twice Daily';
      case 'three_times_daily': return 'Three Times Daily';
      case 'as_needed': return 'As Needed';
      default: return frequency;
    }
  };

  const getNextDose = (reminderTimes: string[]) => {
    if (!reminderTimes.length) return 'No times set';
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    for (const time of reminderTimes) {
      const [hours, minutes] = time.split(':').map(Number);
      const timeInMinutes = hours * 60 + minutes;
      if (timeInMinutes > currentTime) {
        return time;
      }
    }
    return reminderTimes[0]; // Next day's first dose
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Medicine Reminders
          </h1>
          <p className="text-muted-foreground">
            Manage your medication schedule and never miss a dose
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Your Medications</h2>
              <Button 
                className="bg-gradient-primary hover:opacity-90"
                onClick={() => setIsAddModalOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Medicine
              </Button>
            </div>

            <div className="space-y-4">
              {loading ? (
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardContent className="p-6">
                    <p className="text-center text-muted-foreground">Loading medications...</p>
                  </CardContent>
                </Card>
              ) : medications.length === 0 ? (
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardContent className="p-6 text-center">
                    <Pill className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">No medications added yet</p>
                    <Button 
                      className="bg-gradient-primary hover:opacity-90"
                      onClick={() => setIsAddModalOpen(true)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Your First Medicine
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                medications.map((medication) => (
                  <Card key={medication.id} className="bg-gradient-card border-0 shadow-card">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Pill className="w-5 h-5 text-primary" />
                            <h3 className="font-semibold text-lg">{medication.medicine_name}</h3>
                            <Badge className={`${getFrequencyBadgeColor(medication.frequency)} text-white`}>
                              {formatFrequency(medication.frequency)}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-2">{medication.dosage}</p>
                          {medication.instructions && (
                            <p className="text-sm text-muted-foreground">{medication.instructions}</p>
                          )}
                        </div>
                        <Switch
                          checked={medication.is_active}
                          onCheckedChange={(checked) => handleToggleReminder(medication.id, checked)}
                        />
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center text-sm">
                          <Clock className="w-4 h-4 mr-2 text-primary" />
                          Next: {getNextDose(medication.reminder_times)}
                        </div>
                        <div className="flex items-center text-sm">
                          <Calendar className="w-4 h-4 mr-2 text-primary" />
                          Start: {new Date(medication.start_date).toLocaleDateString()}
                        </div>
                        {medication.end_date && (
                          <div className="flex items-center text-sm">
                            <Calendar className="w-4 h-4 mr-2 text-primary" />
                            End: {new Date(medication.end_date).toLocaleDateString()}
                          </div>
                        )}
                      </div>

                      <div className="mb-4">
                        <p className="text-sm font-medium mb-2">Reminder Times:</p>
                        <div className="flex gap-2 flex-wrap">
                          {medication.reminder_times.map((time, index) => (
                            <Badge key={index} variant="outline">
                              {time}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteMedicine(medication.id)}
                          className="flex items-center gap-1 text-red-600"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {medications
                    .filter(med => med.is_active)
                    .flatMap(med => 
                      med.reminder_times.map(time => ({
                        time,
                        medicine: med.medicine_name,
                        dosage: med.dosage
                      }))
                    )
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map((reminder, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div>
                          <p className="font-medium">{reminder.time}</p>
                          <p className="text-sm text-muted-foreground">
                            {reminder.medicine} - {reminder.dosage}
                          </p>
                        </div>
                        <Bell className="w-4 h-4 text-primary" />
                      </div>
                    ))}
                  {medications.filter(med => med.is_active).length === 0 && (
                    <p className="text-center text-muted-foreground">No active reminders</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Medication Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Take medications at the same time daily</li>
                  <li>• Keep medications in their original containers</li>
                  <li>• Store in a cool, dry place</li>
                  <li>• Never share medications with others</li>
                  <li>• Check expiry dates regularly</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Medications</span>
                    <span className="font-semibold">{medications.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Active Reminders</span>
                    <span className="font-semibold text-green-600">
                      {medications.filter(m => m.is_active).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Daily Doses</span>
                    <span className="font-semibold">
                      {medications
                        .filter(m => m.is_active)
                        .reduce((total, med) => total + med.reminder_times.length, 0)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <AddMedicineModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
}
