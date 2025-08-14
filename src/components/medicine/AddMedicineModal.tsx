import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Pill, Plus, X } from 'lucide-react';

interface AddMedicineModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (medicineData: any) => Promise<boolean>;
  initialData?: any;
  mode?: 'add' | 'edit';
}

const frequencies = [
  { value: 'once_daily', label: 'Once Daily', times: ['08:00'] },
  { value: 'twice_daily', label: 'Twice Daily', times: ['08:00', '20:00'] },
  { value: 'three_times_daily', label: 'Three Times Daily', times: ['08:00', '14:00', '20:00'] },
  { value: 'as_needed', label: 'As Needed', times: [] }
];

export function AddMedicineModal({ 
  open, 
  onOpenChange, 
  onSubmit, 
  initialData,
  mode = 'add' 
}: AddMedicineModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    medicine_name: initialData?.medicine_name || '',
    dosage: initialData?.dosage || '',
    frequency: initialData?.frequency || '',
    start_date: initialData?.start_date || new Date().toISOString().split('T')[0],
    end_date: initialData?.end_date || '',
    reminder_times: initialData?.reminder_times || [],
    instructions: initialData?.instructions || '',
    is_active: initialData?.is_active !== undefined ? initialData.is_active : true
  });

  const handleFrequencyChange = (frequency: string) => {
    const selectedFreq = frequencies.find(f => f.value === frequency);
    setFormData(prev => ({
      ...prev,
      frequency,
      reminder_times: selectedFreq?.times || []
    }));
  };

  const addReminderTime = () => {
    const newTime = '08:00';
    setFormData(prev => ({
      ...prev,
      reminder_times: [...prev.reminder_times, newTime]
    }));
  };

  const updateReminderTime = (index: number, time: string) => {
    setFormData(prev => ({
      ...prev,
      reminder_times: prev.reminder_times.map((t, i) => i === index ? time : t)
    }));
  };

  const removeReminderTime = (index: number) => {
    setFormData(prev => ({
      ...prev,
      reminder_times: prev.reminder_times.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const success = await onSubmit(formData);

    if (success) {
      if (mode === 'add') {
        setFormData({
          medicine_name: '',
          dosage: '',
          frequency: '',
          start_date: new Date().toISOString().split('T')[0],
          end_date: '',
          reminder_times: [],
          instructions: '',
          is_active: true
        });
      }
      onOpenChange(false);
    }
    setLoading(false);
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pill className="h-5 w-5" />
            {mode === 'edit' ? 'Edit Medicine' : 'Add Medicine Reminder'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="medicine_name">Medicine Name *</Label>
              <Input
                id="medicine_name"
                value={formData.medicine_name}
                onChange={(e) => setFormData(prev => ({ ...prev, medicine_name: e.target.value }))}
                placeholder="Paracetamol"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dosage">Dosage *</Label>
              <Input
                id="dosage"
                value={formData.dosage}
                onChange={(e) => setFormData(prev => ({ ...prev, dosage: e.target.value }))}
                placeholder="500mg"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency *</Label>
            <Select value={formData.frequency} onValueChange={handleFrequencyChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                {frequencies.map(freq => (
                  <SelectItem key={freq.value} value={freq.value}>{freq.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start_date">Start Date *</Label>
              <Input
                id="start_date"
                type="date"
                min={minDate}
                value={formData.start_date}
                onChange={(e) => setFormData(prev => ({ ...prev, start_date: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end_date">End Date (Optional)</Label>
              <Input
                id="end_date"
                type="date"
                min={formData.start_date}
                value={formData.end_date}
                onChange={(e) => setFormData(prev => ({ ...prev, end_date: e.target.value }))}
              />
            </div>
          </div>

          {formData.frequency !== 'as_needed' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Reminder Times</Label>
                <Button type="button" variant="outline" size="sm" onClick={addReminderTime}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Time
                </Button>
              </div>
              <div className="space-y-2">
                {formData.reminder_times.map((time, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      type="time"
                      value={time}
                      onChange={(e) => updateReminderTime(index, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeReminderTime(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="instructions">Instructions</Label>
            <Textarea
              id="instructions"
              value={formData.instructions}
              onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
              placeholder="Take with food, avoid alcohol..."
              rows={3}
            />
          </div>

          {mode === 'edit' && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                className="rounded"
              />
              <Label htmlFor="is_active">Active reminder</Label>
            </div>
          )}

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1 bg-gradient-primary hover:opacity-90">
              {loading ? 'Saving...' : mode === 'edit' ? 'Update Medicine' : 'Add Medicine'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}