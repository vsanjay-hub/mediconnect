import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export interface Appointment {
  id: string;
  doctor_name: string;
  specialty: string;
  appointment_date: string;
  appointment_time: string;
  location: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  notes?: string;
  fee?: number;
}

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchAppointments = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('user_id', user.id)
      .order('appointment_date', { ascending: true });

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch appointments',
        variant: 'destructive'
      });
    } else {
      setAppointments(data || []);
    }
    setLoading(false);
  };

  const createAppointment = async (appointmentData: Omit<Appointment, 'id'>) => {
    if (!user) return;

    const { error } = await supabase
      .from('appointments')
      .insert([{ ...appointmentData, user_id: user.id }]);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to create appointment',
        variant: 'destructive'
      });
      return false;
    } else {
      toast({
        title: 'Success',
        description: 'Appointment booked successfully'
      });
      fetchAppointments();
      return true;
    }
  };

  const updateAppointment = async (id: string, updates: Partial<Appointment>) => {
    const { error } = await supabase
      .from('appointments')
      .update(updates)
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update appointment',
        variant: 'destructive'
      });
      return false;
    } else {
      toast({
        title: 'Success',
        description: 'Appointment updated successfully'
      });
      fetchAppointments();
      return true;
    }
  };

  const deleteAppointment = async (id: string) => {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to cancel appointment',
        variant: 'destructive'
      });
      return false;
    } else {
      toast({
        title: 'Success',
        description: 'Appointment cancelled successfully'
      });
      fetchAppointments();
      return true;
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [user]);

  return {
    appointments,
    loading,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    refetch: fetchAppointments
  };
}