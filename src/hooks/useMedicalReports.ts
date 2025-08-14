import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export interface MedicalReport {
  id: string;
  title: string;
  report_type: 'lab_report' | 'prescription' | 'imaging' | 'consultation_notes' | 'other';
  file_path?: string;
  file_name?: string;
  file_size?: number;
  description?: string;
  report_date: string;
  doctor_name?: string;
  hospital_name?: string;
}

export function useMedicalReports() {
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchReports = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('medical_reports')
      .select('*')
      .eq('user_id', user.id)
      .order('report_date', { ascending: false });

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch medical reports',
        variant: 'destructive'
      });
    } else {
      setReports(data || []);
    }
    setLoading(false);
  };

  const uploadReport = async (file: File, reportData: Omit<MedicalReport, 'id' | 'file_path' | 'file_name' | 'file_size'>) => {
    if (!user) return false;

    try {
      // Upload file to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('medical-reports')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Create database record
      const { error: dbError } = await supabase
        .from('medical_reports')
        .insert([{
          ...reportData,
          user_id: user.id,
          file_path: fileName,
          file_name: file.name,
          file_size: file.size
        }]);

      if (dbError) throw dbError;

      toast({
        title: 'Success',
        description: 'Medical report uploaded successfully'
      });
      fetchReports();
      return true;
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to upload report',
        variant: 'destructive'
      });
      return false;
    }
  };

  const downloadReport = async (report: MedicalReport) => {
    if (!report.file_path) return;

    try {
      const { data, error } = await supabase.storage
        .from('medical-reports')
        .download(report.file_path);

      if (error) throw error;

      // Create download link
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = report.file_name || 'report';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: 'Success',
        description: 'Report downloaded successfully'
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to download report',
        variant: 'destructive'
      });
    }
  };

  const deleteReport = async (id: string, filePath?: string) => {
    try {
      // Delete file from storage if exists
      if (filePath) {
        await supabase.storage
          .from('medical-reports')
          .remove([filePath]);
      }

      // Delete database record
      const { error } = await supabase
        .from('medical_reports')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Success',
        description: 'Report deleted successfully'
      });
      fetchReports();
      return true;
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete report',
        variant: 'destructive'
      });
      return false;
    }
  };

  useEffect(() => {
    fetchReports();
  }, [user]);

  return {
    reports,
    loading,
    uploadReport,
    downloadReport,
    deleteReport,
    refetch: fetchReports
  };
}