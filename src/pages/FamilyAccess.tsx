import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Plus, Heart, Activity, Calendar, AlertCircle } from "lucide-react";

export default function FamilyAccess() {
  const familyMembers = [
    {
      id: "FAM001",
      name: "Rajesh Kumar",
      relation: "Self",
      age: 42,
      gender: "Male",
      lastCheckup: "2024-01-15",
      healthStatus: "Good",
      upcomingAppointments: 1,
      medications: 2,
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "FAM002", 
      name: "Priya Kumar",
      relation: "Spouse",
      age: 38,
      gender: "Female",
      lastCheckup: "2024-01-10",
      healthStatus: "Excellent",
      upcomingAppointments: 0,
      medications: 1,
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "FAM003",
      name: "Arjun Kumar",
      relation: "Son",
      age: 12,
      gender: "Male", 
      lastCheckup: "2023-12-20",
      healthStatus: "Good",
      upcomingAppointments: 1,
      medications: 0,
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "FAM004",
      name: "Anita Kumar",
      relation: "Mother",
      age: 68,
      gender: "Female",
      lastCheckup: "2024-01-08",
      healthStatus: "Needs Attention",
      upcomingAppointments: 2,
      medications: 4,
      avatar: "/api/placeholder/40/40"
    }
  ];

  const getHealthStatusColor = (status: string) => {
    switch (status) {
      case "Excellent": return "bg-gradient-secondary";
      case "Good": return "bg-gradient-primary";
      case "Needs Attention": return "bg-warning";
      default: return "bg-muted";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Family Access
          </h1>
          <p className="text-muted-foreground">
            Manage healthcare for your entire family in one place
          </p>
        </div>

        <div className="grid gap-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Family Members</h2>
            <Button className="bg-gradient-primary hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" />
              Add Family Member
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {familyMembers.map((member) => (
              <Card key={member.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{member.name}</CardTitle>
                      <CardDescription>
                        {member.relation} • {member.age} years • {member.gender}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    <Badge className={getHealthStatusColor(member.healthStatus)}>
                      <Heart className="w-3 h-3 mr-1" />
                      {member.healthStatus}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center p-2 rounded-lg bg-muted/30">
                      <Calendar className="w-4 h-4 mx-auto mb-1 text-primary" />
                      <div className="font-semibold">{member.upcomingAppointments}</div>
                      <div className="text-xs text-muted-foreground">Appointments</div>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-muted/30">
                      <Activity className="w-4 h-4 mx-auto mb-1 text-primary" />
                      <div className="font-semibold">{member.medications}</div>
                      <div className="text-xs text-muted-foreground">Medications</div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-2">Last Checkup</p>
                    <p className="text-sm font-medium">{member.lastCheckup}</p>
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Profile
                    </Button>
                    <Button size="sm" className="flex-1 bg-gradient-primary hover:opacity-90">
                      Manage
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Family Health Summary */}
          <div className="grid gap-6 lg:grid-cols-3 mt-8">
            <Card className="bg-gradient-primary text-white border-0">
              <CardHeader>
                <CardTitle>Family Health Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Total Members</span>
                  <span className="font-bold">{familyMembers.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Upcoming Appointments</span>
                  <span className="font-bold">
                    {familyMembers.reduce((sum, member) => sum + member.upcomingAppointments, 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Active Medications</span>
                  <span className="font-bold">
                    {familyMembers.reduce((sum, member) => sum + member.medications, 0)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Health Alerts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">Anita's blood pressure checkup due</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Arjun's vaccination scheduled</span>
                </div>
                <Button variant="secondary" className="w-full mt-4">
                  View All Alerts
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-gradient-primary hover:opacity-90">
                  <Users className="w-4 h-4 mr-2" />
                  Family Health Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Group Checkup
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Activity className="w-4 h-4 mr-2" />
                  Family Health Goals
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}