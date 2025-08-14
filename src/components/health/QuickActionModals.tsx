import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Activity, Droplets, Stethoscope } from 'lucide-react';

interface QuickActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: 'exercise' | 'water' | 'vitals';
  onSubmit: (data: any) => Promise<boolean>;
}

export function QuickActionModal({ open, onOpenChange, type, onSubmit }: QuickActionModalProps) {
  const [loading, setLoading] = useState(false);
  const [exerciseData, setExerciseData] = useState({
    calories: '',
    notes: ''
  });
  const [waterAmount, setWaterAmount] = useState('250');
  const [vitalsData, setVitalsData] = useState({
    heartRate: '',
    systolic: '',
    diastolic: '',
    temperature: '',
    weight: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let submitData;
    switch (type) {
      case 'exercise':
        submitData = {
          caloriesBurned: parseInt(exerciseData.calories),
          notes: exerciseData.notes
        };
        break;
      case 'water':
        submitData = parseInt(waterAmount);
        break;
      case 'vitals':
        submitData = {
          heartRate: vitalsData.heartRate ? parseInt(vitalsData.heartRate) : undefined,
          systolic: vitalsData.systolic ? parseInt(vitalsData.systolic) : undefined,
          diastolic: vitalsData.diastolic ? parseInt(vitalsData.diastolic) : undefined,
          temperature: vitalsData.temperature ? parseFloat(vitalsData.temperature) : undefined,
          weight: vitalsData.weight ? parseFloat(vitalsData.weight) : undefined
        };
        break;
    }

    const success = await onSubmit(submitData);
    
    if (success) {
      // Reset forms
      setExerciseData({ calories: '', notes: '' });
      setWaterAmount('250');
      setVitalsData({
        heartRate: '',
        systolic: '',
        diastolic: '',
        temperature: '',
        weight: ''
      });
      onOpenChange(false);
    }
    setLoading(false);
  };

  const getTitle = () => {
    switch (type) {
      case 'exercise': return 'Log Exercise';
      case 'water': return 'Add Water Intake';
      case 'vitals': return 'Record Vitals';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'exercise': return <Activity className="h-5 w-5" />;
      case 'water': return <Droplets className="h-5 w-5" />;
      case 'vitals': return <Stethoscope className="h-5 w-5" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getIcon()}
            {getTitle()}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {type === 'exercise' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="calories">Calories Burned *</Label>
                <Input
                  id="calories"
                  type="number"
                  value={exerciseData.calories}
                  onChange={(e) => setExerciseData(prev => ({ ...prev, calories: e.target.value }))}
                  placeholder="150"
                  min="1"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Exercise Details</Label>
                <Textarea
                  id="notes"
                  value={exerciseData.notes}
                  onChange={(e) => setExerciseData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="30 min jogging in park"
                  rows={3}
                />
              </div>
            </>
          )}

          {type === 'water' && (
            <div className="space-y-2">
              <Label htmlFor="water">Water Amount (ml) *</Label>
              <div className="flex gap-2">
                <Input
                  id="water"
                  type="number"
                  value={waterAmount}
                  onChange={(e) => setWaterAmount(e.target.value)}
                  placeholder="250"
                  min="1"
                  className="flex-1"
                  required
                />
                <div className="flex gap-1">
                  {['250', '500', '750'].map(amount => (
                    <Button
                      key={amount}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setWaterAmount(amount)}
                    >
                      {amount}ml
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {type === 'vitals' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                  <Input
                    id="heartRate"
                    type="number"
                    value={vitalsData.heartRate}
                    onChange={(e) => setVitalsData(prev => ({ ...prev, heartRate: e.target.value }))}
                    placeholder="72"
                    min="30"
                    max="200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    value={vitalsData.weight}
                    onChange={(e) => setVitalsData(prev => ({ ...prev, weight: e.target.value }))}
                    placeholder="70.5"
                    min="20"
                    max="300"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="systolic">Systolic BP</Label>
                  <Input
                    id="systolic"
                    type="number"
                    value={vitalsData.systolic}
                    onChange={(e) => setVitalsData(prev => ({ ...prev, systolic: e.target.value }))}
                    placeholder="120"
                    min="50"
                    max="250"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diastolic">Diastolic BP</Label>
                  <Input
                    id="diastolic"
                    type="number"
                    value={vitalsData.diastolic}
                    onChange={(e) => setVitalsData(prev => ({ ...prev, diastolic: e.target.value }))}
                    placeholder="80"
                    min="30"
                    max="150"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="temperature">Body Temperature (°C)</Label>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  value={vitalsData.temperature}
                  onChange={(e) => setVitalsData(prev => ({ ...prev, temperature: e.target.value }))}
                  placeholder="36.5"
                  min="30"
                  max="45"
                />
              </div>
            </>
          )}

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1 bg-gradient-primary hover:opacity-90">
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}