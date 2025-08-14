import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export interface HealthEntry {
  id: string;
  entry_date: string;
  heart_rate?: number;
  blood_pressure_systolic?: number;
  blood_pressure_diastolic?: number;
  body_temperature?: number;
  weight?: number;
  steps?: number;
  water_intake?: number;
  sleep_hours?: number;
  calories_burned?: number;
  notes?: string;
}

export function useHealthTracker() {
  const [entries, setEntries] = useState<HealthEntry[]>([]);
  const [todayEntry, setTodayEntry] = useState<HealthEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchEntries = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('health_entries')
      .select('*')
      .eq('user_id', user.id)
      .order('entry_date', { ascending: false });

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch health entries',
        variant: 'destructive'
      });
    } else {
      setEntries(data || []);
      
      // Find today's entry
      const today = new Date().toISOString().split('T')[0];
      const todaysEntry = data?.find(entry => entry.entry_date === today);
      setTodayEntry(todaysEntry || null);
    }
    setLoading(false);
  };

  const createOrUpdateTodayEntry = async (entryData: Partial<HealthEntry>) => {
    if (!user) return false;

    const today = new Date().toISOString().split('T')[0];
    
    try {
      if (todayEntry) {
        // Update existing entry
        const { error } = await supabase
          .from('health_entries')
          .update(entryData)
          .eq('id', todayEntry.id);

        if (error) throw error;
      } else {
        // Create new entry
        const { error } = await supabase
          .from('health_entries')
          .insert([{ 
            ...entryData, 
            user_id: user.id, 
            entry_date: today 
          }]);

        if (error) throw error;
      }

      toast({
        title: 'Success',
        description: 'Health data updated successfully'
      });
      fetchEntries();
      return true;
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update health data',
        variant: 'destructive'
      });
      return false;
    }
  };

  const logExercise = async (caloriesBurned: number, notes?: string) => {
    const currentCalories = todayEntry?.calories_burned || 0;
    return createOrUpdateTodayEntry({
      calories_burned: currentCalories + caloriesBurned,
      notes: notes ? `${todayEntry?.notes || ''}\nExercise: ${notes}`.trim() : todayEntry?.notes
    });
  };

  const addWaterIntake = async (amount: number) => {
    const currentIntake = todayEntry?.water_intake || 0;
    return createOrUpdateTodayEntry({
      water_intake: currentIntake + amount
    });
  };

  const recordVitals = async (vitals: {
    heartRate?: number;
    systolic?: number;
    diastolic?: number;
    temperature?: number;
    weight?: number;
  }) => {
    return createOrUpdateTodayEntry({
      heart_rate: vitals.heartRate,
      blood_pressure_systolic: vitals.systolic,
      blood_pressure_diastolic: vitals.diastolic,
      body_temperature: vitals.temperature,
      weight: vitals.weight
    });
  };

  const updateSteps = async (steps: number) => {
    return createOrUpdateTodayEntry({ steps });
  };

  const updateSleep = async (hours: number) => {
    return createOrUpdateTodayEntry({ sleep_hours: hours });
  };

  useEffect(() => {
    fetchEntries();
  }, [user]);

  return {
    entries,
    todayEntry,
    loading,
    createOrUpdateTodayEntry,
    logExercise,
    addWaterIntake,
    recordVitals,
    updateSteps,
    updateSleep,
    refetch: fetchEntries
  };
}