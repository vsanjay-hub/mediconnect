import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Pill, Plus, X } from 'lucide-react';
import { useMedicineReminders } from '@/hooks/useMedicineReminders';

interface AddMedicineModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  isOpen, 
  onClose, 
  initialData,
  mode = 'add' 
}: AddMedicineModalProps) {
  const [loading, setLoading] = useState(false);
  const { createMedicine, updateMedicine } = useMedicineReminders();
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

  const [customTime, setCustomTime] = useState('');

  const handleFrequencyChange = (frequency: string) => {
    const selectedFreq = frequencies.find(f => f.value === frequency);
    setFormData(prev => ({
      ...prev,
      frequency,
      reminder_times: selectedFreq?.times || []
    }));
  };

  const addCustomTime = () => {
    if (customTime && !formData.reminder_times.includes(customTime)) {
      setFormData(prev => ({
        ...prev,
        reminder_times: [...prev.reminder_times, customTime].sort()
      }));
      setCustomTime('');
    }
  };

  const removeTime = (timeToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      reminder_times: prev.reminder_times.filter(time => time !== timeToRemove)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let success = false;
      
      if (mode === 'edit' && initialData?.id) {
        success = await updateMedicine(initialData.id, formData);
      } else {
        success = await createMedicine(formData);
      }

      if (success) {
        onClose();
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
    } catch (error) {
      console.error('Failed to save medicine:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pill className="w-5 h-5" />
            {mode === 'edit' ? 'Edit Medicine' : 'Add New Medicine'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="medicine_name">Medicine Name</Label>
            <Input
              id="medicine_name"
              value={formData.medicine_name}
              onChange={(e) => setFormData(prev => ({ ...prev, medicine_name: e.target.value }))}
              placeholder="e.g., Metformin 500mg"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dosage">Dosage</Label>
            <Input
              id="dosage"
              value={formData.dosage}
              onChange={(e) => setFormData(prev => ({ ...prev, dosage: e.target.value }))}
              placeholder="e.g., 1 tablet, 5ml"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select value={formData.frequency} onValueChange={handleFrequencyChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                {frequencies.map((freq) => (
                  <SelectItem key={freq.value} value={freq.value}>
                    {freq.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start_date">Start Date</Label>
              <Input
                id="start_date"
                type="date"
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
                value={formData.end_date}
                onChange={(e) => setFormData(prev => ({ ...prev, end_date: e.target.value }))}
                min={formData.start_date}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Reminder Times</Label>
            <div className="flex gap-2 mb-2">
              <Input
                type="time"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                placeholder="Add custom time"
                className="flex-1"
              />
              <Button type="button" onClick={addCustomTime} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex gap-2 flex-wrap">
              {formData.reminder_times.map((time) => (
                <Badge key={time} variant="secondary" className="flex items-center gap-1">
                  {time}
                  <X
                    className="w-3 h-3 cursor-pointer"
                    onClick={() => removeTime(time)}
                  />
                </Badge>
              ))}
            </div>
            {formData.reminder_times.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Select a frequency or add custom times
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="instructions">Instructions (Optional)</Label>
            <Textarea
              id="instructions"
              value={formData.instructions}
              onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
              placeholder="e.g., Take with food, Avoid alcohol"
              rows={3}
            />
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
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
