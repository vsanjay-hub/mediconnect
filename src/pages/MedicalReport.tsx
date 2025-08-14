import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Eye, Calendar, User } from "lucide-react";

export default function MedicalReport() {
  const reports = [
    {
      id: "RPT001",
      title: "Blood Test Report",
      doctor: "Dr. Priya Sharma",
      date: "2024-01-20",
      type: "Lab Report",
      status: "Normal",
      size: "2.4 MB"
    },
    {
      id: "RPT002",
      title: "X-Ray Chest",
      doctor: "Dr. Rajesh Kumar", 
      date: "2024-01-18",
      type: "Radiology",
      status: "Reviewed",
      size: "1.8 MB"
    },
    {
      id: "RPT003",
      title: "ECG Report",
      doctor: "Dr. Priya Sharma",
      date: "2024-01-15",
      type: "Cardiology",
      status: "Normal",
      size: "856 KB"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Medical Reports
          </h1>
          <p className="text-muted-foreground">
            Access and manage all your medical reports digitally
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
              {reports.map((report) => (
                <Card key={report.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 rounded-lg bg-gradient-primary/10">
                          <FileText className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl mb-1">{report.title}</CardTitle>
                          <CardDescription className="flex items-center space-x-4">
                            <span className="flex items-center space-x-1">
                              <User className="w-4 h-4" />
                              <span>{report.doctor}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{report.date}</span>
                            </span>
                          </CardDescription>
                        </div>
                      </div>
                      <Badge 
                        variant={report.status === 'Normal' ? 'default' : 'secondary'}
                        className={report.status === 'Normal' ? 'bg-gradient-secondary' : ''}
                      >
                        {report.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Type: {report.type}</p>
                        <p className="text-sm text-muted-foreground">Size: {report.size}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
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
                <CardTitle>Upload Report</CardTitle>
                <CardDescription>
                  Add new medical reports to your profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-gradient-primary hover:opacity-90">
                  Upload New Report
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Report Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Total Reports</span>
                  <span className="font-bold">{reports.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Normal Reports</span>
                  <span className="font-bold">
                    {reports.filter(r => r.status === 'Normal').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Pending Review</span>
                  <span className="font-bold">
                    {reports.filter(r => r.status === 'Reviewed').length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}