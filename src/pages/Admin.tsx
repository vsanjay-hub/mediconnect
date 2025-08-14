import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Activity, 
  DollarSign, 
  Calendar,
  UserCog,
  FileText,
  Settings,
  BarChart3,
  Shield,
  Database,
  Bell
} from "lucide-react";

export default function Admin() {
  const stats = [
    {
      title: "Total Patients",
      value: "12,456",
      change: "+12%",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Active Appointments",
      value: "342",
      change: "+5%", 
      icon: Calendar,
      color: "text-green-600"
    },
    {
      title: "Revenue (₹)",
      value: "₹8,45,000",
      change: "+8%",
      icon: DollarSign,
      color: "text-purple-600"
    },
    {
      title: "System Health",
      value: "99.8%",
      change: "+0.2%",
      icon: Activity,
      color: "text-orange-600"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: "New patient registration",
      user: "Amit Sharma",
      time: "5 minutes ago",
      type: "success"
    },
    {
      id: 2,
      action: "Appointment scheduled",
      user: "Dr. Priya Sharma",
      time: "12 minutes ago",
      type: "info"
    },
    {
      id: 3,
      action: "Payment processed",
      user: "System",
      time: "18 minutes ago",
      type: "success"
    },
    {
      id: 4,
      action: "System backup completed",
      user: "Admin",
      time: "1 hour ago",
      type: "info"
    }
  ];

  const pendingTasks = [
    {
      id: 1,
      task: "Review insurance claims",
      priority: "High",
      assignee: "Dr. Kumar",
      dueDate: "Today"
    },
    {
      id: 2,
      task: "Update patient records",
      priority: "Medium", 
      assignee: "Nurse Priya",
      dueDate: "Tomorrow"
    },
    {
      id: 3,
      task: "Monthly report generation",
      priority: "Low",
      assignee: "Admin",
      dueDate: "This week"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage your healthcare system and monitor key metrics
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-gradient-card border-0 shadow-card">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                    {stat.change} from last month
                  </Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="patients">Patients</TabsTrigger>
                <TabsTrigger value="doctors">Doctors</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Recent Activities */}
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader>
                    <CardTitle>Recent Activities</CardTitle>
                    <CardDescription>
                      Latest system activities and user actions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/20">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                        }`} />
                        <div className="flex-1">
                          <div className="text-sm font-medium">{activity.action}</div>
                          <div className="text-xs text-muted-foreground">
                            by {activity.user} • {activity.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="patients" className="space-y-6">
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader>
                    <CardTitle>Patient Management</CardTitle>
                    <CardDescription>
                      Manage patient records and registrations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-4 rounded-lg bg-gradient-primary text-white">
                        <div className="text-2xl font-bold">2,845</div>
                        <div className="text-white/80 text-sm">Active Patients</div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-gradient-secondary text-white">
                        <div className="text-2xl font-bold">156</div>
                        <div className="text-white/80 text-sm">New This Month</div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-warning text-white">
                        <div className="text-2xl font-bold">23</div>
                        <div className="text-white/80 text-sm">Pending Reviews</div>
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-primary hover:opacity-90">
                      <Users className="w-4 h-4 mr-2" />
                      View All Patients
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="doctors" className="space-y-6">
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader>
                    <CardTitle>Doctor Management</CardTitle>
                    <CardDescription>
                      Manage doctor profiles and schedules
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-4 rounded-lg bg-gradient-primary text-white">
                        <div className="text-2xl font-bold">45</div>
                        <div className="text-white/80 text-sm">Active Doctors</div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-gradient-secondary text-white">
                        <div className="text-2xl font-bold">38</div>
                        <div className="text-white/80 text-sm">Available Today</div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-accent text-white">
                        <div className="text-2xl font-bold">12</div>
                        <div className="text-white/80 text-sm">Specialties</div>
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-secondary hover:opacity-90">
                      <UserCog className="w-4 h-4 mr-2" />
                      Manage Doctors
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-6">
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader>
                    <CardTitle>System Reports</CardTitle>
                    <CardDescription>
                      Generate and view system reports
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <Button variant="outline" className="h-16 flex-col">
                        <BarChart3 className="w-6 h-6 mb-2" />
                        Monthly Analytics
                      </Button>
                      <Button variant="outline" className="h-16 flex-col">
                        <FileText className="w-6 h-6 mb-2" />
                        Patient Reports
                      </Button>
                      <Button variant="outline" className="h-16 flex-col">
                        <DollarSign className="w-6 h-6 mb-2" />
                        Financial Reports
                      </Button>
                      <Button variant="outline" className="h-16 flex-col">
                        <Activity className="w-6 h-6 mb-2" />
                        System Health
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            {/* Pending Tasks */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Pending Tasks</CardTitle>
                <CardDescription>
                  Tasks requiring your attention
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="p-3 rounded-lg border bg-background/50">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium text-sm">{task.task}</div>
                      <Badge 
                        variant={
                          task.priority === 'High' ? 'destructive' : 
                          task.priority === 'Medium' ? 'default' : 'secondary'
                        }
                        className="text-xs"
                      >
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Assigned to: {task.assignee} • Due: {task.dueDate}
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <Bell className="w-4 h-4 mr-2" />
                  View All Tasks
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-primary text-white border-0">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription className="text-white/80">
                  Common administrative tasks
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="secondary" className="w-full justify-start">
                  <Database className="w-4 h-4 mr-2" />
                  Backup Database
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  System Settings
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  Security Logs
                </Button>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>System Status</CardTitle>
                <CardDescription className="text-white/80">
                  Current system health and performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Server Status</span>
                  <span className="font-bold">Online</span>
                </div>
                <div className="flex justify-between">
                  <span>Database</span>
                  <span className="font-bold">Healthy</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Backup</span>
                  <span className="font-bold">2 hours ago</span>
                </div>
                <div className="flex justify-between">
                  <span>Uptime</span>
                  <span className="font-bold">99.8%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}