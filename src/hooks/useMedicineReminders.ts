import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export interface MedicineReminder {
  id: string;
  medicine_name: string;
  dosage: string;
  frequency: 'once_daily' | 'twice_daily' | 'three_times_daily' | 'as_needed';
  start_date: string;
  end_date?: string;
  reminder_times: string[];
  instructions?: string;
  is_active: boolean;
}

export function useMedicineReminders() {
  const [reminders, setReminders] = useState<MedicineReminder[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchReminders = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('medicine_reminders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch medicine reminders',
        variant: 'destructive'
      });
    } else {
      setReminders(data || []);
    }
    setLoading(false);
  };

  const createReminder = async (reminderData: Omit<MedicineReminder, 'id'>) => {
    if (!user) return false;

    const { error } = await supabase
      .from('medicine_reminders')
      .insert([{ ...reminderData, user_id: user.id }]);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to create reminder',
        variant: 'destructive'
      });
      return false;
    } else {
      toast({
        title: 'Success',
        description: 'Medicine reminder created successfully'
      });
      fetchReminders();
      return true;
    }
  };

  const updateReminder = async (id: string, updates: Partial<MedicineReminder>) => {
    const { error } = await supabase
      .from('medicine_reminders')
      .update(updates)
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update reminder',
        variant: 'destructive'
      });
      return false;
    } else {
      toast({
        title: 'Success',
        description: 'Reminder updated successfully'
      });
      fetchReminders();
      return true;
    }
  };

  const deleteReminder = async (id: string) => {
    const { error } = await supabase
      .from('medicine_reminders')
      .delete()
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete reminder',
        variant: 'destructive'
      });
      return false;
    } else {
      toast({
        title: 'Success',
        description: 'Reminder deleted successfully'
      });
      fetchReminders();
      return true;
    }
  };

  const toggleReminder = async (id: string, isActive: boolean) => {
    return updateReminder(id, { is_active: isActive });
  };

  useEffect(() => {
    fetchReminders();
  }, [user]);

  return {
    reminders,
    loading,
    createReminder,
    updateReminder,
    deleteReminder,
    toggleReminder,
    refetch: fetchReminders
  };
}