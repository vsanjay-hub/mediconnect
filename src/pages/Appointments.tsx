import { useState } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Phone, User, Plus, Edit, Trash2, CheckCircle } from "lucide-react";
import { BookAppointmentModal } from "@/components/appointments/BookAppointmentModal-new";
import { useAppointments } from "@/hooks/useAppointments";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export default function Appointments() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const { appointments, loading, updateAppointment, deleteAppointment } = useAppointments();
  const { user } = useAuth();
  const { toast } = useToast();

  const handleStatusUpdate = async (appointmentId: string, newStatus: 'confirmed' | 'cancelled' | 'completed') => {
    const success = await updateAppointment(appointmentId, { status: newStatus });
    if (success) {
      toast({
        title: 'Success',
        description: `Appointment ${newStatus} successfully`,
      });
    }
  };

  const handleDeleteAppointment = async (appointmentId: string) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      const success = await deleteAppointment(appointmentId);
      if (success) {
        toast({
          title: 'Success',
          description: 'Appointment deleted successfully',
        });
      }
    }
  };

  const handleCallHospital = () => {
    toast({
      title: 'Hospital Contact',
      description: 'Feature will redirect to hospital contact information.',
    });
  };

  const handleFindDoctor = () => {
    toast({
      title: 'Find Doctor',
      description: 'Feature will open doctor search and recommendation system.',
    });
  };

  const handleEnableReminders = () => {
    toast({
      title: 'WhatsApp Reminders',
      description: 'Feature will enable WhatsApp notifications for appointment reminders.',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      case 'completed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Appointments
          </h1>
          <p className="text-muted-foreground">
            Manage your medical appointments and consultations
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Upcoming Appointments</h2>
              <Button 
                className="bg-gradient-primary hover:opacity-90"
                onClick={() => setIsBookingModalOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Book New Appointment
              </Button>
            </div>

          <div className="space-y-4">
            {loading ? (
              <Card className="bg-gradient-card border-0 shadow-card">
                <CardContent className="p-6">
                  <p className="text-center text-muted-foreground">Loading appointments...</p>
                </CardContent>
              </Card>
            ) : appointments.length === 0 ? (
              <Card className="bg-gradient-card border-0 shadow-card">
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground mb-4">No appointments scheduled</p>
                  <Button 
                    className="bg-gradient-primary hover:opacity-90"
                    onClick={() => setIsBookingModalOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Book Your First Appointment
                  </Button>
                </CardContent>
              </Card>
            ) : (
              appointments.map((appointment) => (
                <Card key={appointment.id} className="bg-gradient-card border-0 shadow-card">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{appointment.doctor_name}</h3>
                        <p className="text-muted-foreground">{appointment.specialty}</p>
                      </div>
                      <Badge className={`${getStatusColor(appointment.status)} text-white`}>
                        {appointment.status}
                      </Badge>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-sm">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        {new Date(appointment.appointment_date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-sm">
                        <Clock className="w-4 h-4 mr-2 text-primary" />
                        {appointment.appointment_time}
                      </div>
                      <div className="flex items-center text-sm">
                        <MapPin className="w-4 h-4 mr-2 text-primary" />
                        {appointment.location}
                      </div>
                      {appointment.fee && (
                        <div className="flex items-center text-sm">
                          <span className="w-4 h-4 mr-2 text-primary">₹</span>
                          {appointment.fee}
                        </div>
                      )}
                    </div>

                    {appointment.notes && (
                      <div className="mb-4 p-3 bg-muted rounded-lg">
                        <p className="text-sm">{appointment.notes}</p>
                      </div>
                    )}

                    <div className="flex gap-2 flex-wrap">
                      {appointment.status === 'pending' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusUpdate(appointment.id, 'confirmed')}
                          className="flex items-center gap-1"
                        >
                          <CheckCircle className="w-3 h-3" />
                          Confirm
                        </Button>
                      )}
                      {appointment.status !== 'completed' && appointment.status !== 'cancelled' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusUpdate(appointment.id, 'cancelled')}
                          className="flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Cancel
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteAppointment(appointment.id)}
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
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start bg-gradient-primary hover:opacity-90"
                  onClick={() => setIsBookingModalOpen(true)}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Appointment
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={handleCallHospital}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Hospital
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={handleFindDoctor}
                >
                  <User className="w-4 h-4 mr-2" />
                  Find Doctor
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>WhatsApp Reminders</CardTitle>
                <CardDescription className="text-white/80">
                  Get automatic reminders for your appointments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={handleEnableReminders}
                >
                  Enable Reminders
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Appointment Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Appointments</span>
                    <span className="font-semibold">{appointments.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Confirmed</span>
                    <span className="font-semibold text-green-600">
                      {appointments.filter(a => a.status === 'confirmed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pending</span>
                    <span className="font-semibold text-yellow-600">
                      {appointments.filter(a => a.status === 'pending').length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <BookAppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}