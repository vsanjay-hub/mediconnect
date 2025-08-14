import { useState } from "react";
import { Navbar } from "@/components/ui/navbar-enhanced";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UploadReportModal } from "@/components/medical-reports/UploadReportModal";
import { useMedicalReports } from "@/hooks/useMedicalReports";
import { FileText, Download, Eye, Calendar, User, Upload, RefreshCw, Trash2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MedicalReport() {
  const { reports, loading, uploadReport, downloadReport, deleteReport, refetch } = useMedicalReports();
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const { toast } = useToast();

  const handleViewReport = (report: any) => {
    // Open report in new tab/window if available
    if (report.file_path) {
      // For now, show a placeholder message
      toast({
        title: "View Report",
        description: "Report viewing functionality will open the file in a new window.",
      });
    } else {
      toast({
        title: "No File",
        description: "This report doesn't have an associated file.",
        variant: "destructive"
      });
    }
  };

  const handleDownloadReport = async (report: any) => {
    await downloadReport(report);
  };

  const handleDeleteReport = async (report: any) => {
    if (window.confirm("Are you sure you want to delete this report? This action cannot be undone.")) {
      await deleteReport(report.id, report.file_path);
    }
  };

  const handleUploadReport = async (file: File, reportData: any) => {
    return await uploadReport(file, reportData);
  };

  const getStatusColor = (type: string) => {
    switch (type) {
      case 'lab_report':
        return 'bg-blue-500/10 text-blue-600 border-blue-200';
      case 'imaging':
        return 'bg-purple-500/10 text-purple-600 border-purple-200';
      case 'prescription':
        return 'bg-green-500/10 text-green-600 border-green-200';
      case 'consultation_notes':
        return 'bg-orange-500/10 text-orange-600 border-orange-200';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-200';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'lab_report':
        return 'Lab Report';
      case 'imaging':
        return 'Imaging';
      case 'prescription':
        return 'Prescription';
      case 'consultation_notes':
        return 'Consultation';
      default:
        return 'Other';
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown size';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return Math.round(bytes / 1024) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <RefreshCw className="h-8 w-8 animate-spin" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
                Medical Reports
              </h1>
              <p className="text-muted-foreground">
                Access and manage all your medical reports digitally
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => refetch()}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <Button
                onClick={() => setUploadModalOpen(true)}
                className="bg-gradient-primary hover:opacity-90 gap-2"
              >
                <Plus className="w-4 h-4" />
                Upload Report
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-3">
            {reports.length === 0 ? (
              <Card className="bg-gradient-card border-0 shadow-card">
                <CardContent className="p-8 text-center">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No Reports Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start by uploading your first medical report
                  </p>
                  <Button
                    onClick={() => setUploadModalOpen(true)}
                    className="bg-gradient-primary hover:opacity-90"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Your First Report
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-1">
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
                              {report.doctor_name && (
                                <span className="flex items-center space-x-1">
                                  <User className="w-4 h-4" />
                                  <span>{report.doctor_name}</span>
                                </span>
                              )}
                              <span className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(report.report_date).toLocaleDateString()}</span>
                              </span>
                            </CardDescription>
                          </div>
                        </div>
                        <Badge 
                          variant="outline"
                          className={getStatusColor(report.report_type)}
                        >
                          {getTypeLabel(report.report_type)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {report.description && (
                          <p className="text-sm text-muted-foreground">
                            {report.description}
                          </p>
                        )}
                        
                        <div className="flex justify-between items-center">
                          <div className="space-y-1">
                            {report.hospital_name && (
                              <p className="text-sm text-muted-foreground">
                                Hospital: {report.hospital_name}
                              </p>
                            )}
                            <p className="text-sm text-muted-foreground">
                              Size: {formatFileSize(report.file_size)}
                            </p>
                          </div>
                          
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleViewReport(report)}
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-gradient-primary hover:opacity-90"
                              onClick={() => handleDownloadReport(report)}
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteReport(report)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Quick Upload</CardTitle>
                <CardDescription>
                  Add new medical reports to your profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => setUploadModalOpen(true)}
                  className="w-full bg-gradient-primary hover:opacity-90"
                >
                  <Upload className="w-4 h-4 mr-2" />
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
                  <span>Lab Reports</span>
                  <span className="font-bold">
                    {reports.filter(r => r.report_type === 'lab_report').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Imaging Reports</span>
                  <span className="font-bold">
                    {reports.filter(r => r.report_type === 'imaging').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Prescriptions</span>
                  <span className="font-bold">
                    {reports.filter(r => r.report_type === 'prescription').length}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Keep all your medical reports in one place</p>
                <p>• Upload reports immediately after consultations</p>
                <p>• Add detailed descriptions for better organization</p>
                <p>• Supported formats: PDF, JPG, PNG, DOC, DOCX</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <UploadReportModal
        open={uploadModalOpen}
        onOpenChange={setUploadModalOpen}
        onSubmit={handleUploadReport}
      />
    </div>
  );
}
