import { useState } from "react";
import { Navbar } from "@/components/ui/navbar-enhanced";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuickActionModal } from "@/components/health/QuickActionModals";
import { useHealthTracker } from "@/hooks/useHealthTracker";
import { Activity, Heart, Droplet, Thermometer, Weight, TrendingUp, Plus, RefreshCw } from "lucide-react";

export default function HealthTracker() {
  const { 
    todayEntry, 
    loading, 
    logExercise, 
    addWaterIntake, 
    recordVitals, 
    refetch 
  } = useHealthTracker();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'exercise' | 'water' | 'vitals'>('exercise');

  const vitals = [
    {
      icon: Heart,
      label: "Heart Rate",
      value: todayEntry?.heart_rate?.toString() || "72",
      unit: "bpm",
      status: "Normal",
      color: "text-red-500",
      bgColor: "bg-red-500/10"
    },
    {
      icon: Droplet,
      label: "Blood Pressure", 
      value: todayEntry?.blood_pressure_systolic && todayEntry?.blood_pressure_diastolic 
        ? `${todayEntry.blood_pressure_systolic}/${todayEntry.blood_pressure_diastolic}`
        : "120/80",
      unit: "mmHg",
      status: "Optimal",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Thermometer,
      label: "Body Temperature",
      value: todayEntry?.body_temperature?.toString() || "98.6",
      unit: "°F",
      status: "Normal",
      color: "text-orange-500", 
      bgColor: "bg-orange-500/10"
    },
    {
      icon: Weight,
      label: "Weight",
      value: todayEntry?.weight?.toString() || "68.5",
      unit: "kg",
      status: "Healthy",
      color: "text-green-500",
      bgColor: "bg-green-500/10"
    }
  ];

  const metrics = [
    { 
      label: "Daily Steps", 
      value: todayEntry?.steps || 8420, 
      target: 10000, 
      unit: "steps" 
    },
    { 
      label: "Water Intake", 
      value: Math.round((todayEntry?.water_intake || 1500) / 250), // Convert ml to glasses
      target: 8, 
      unit: "glasses" 
    },
    { 
      label: "Sleep Hours", 
      value: todayEntry?.sleep_hours || 7.5, 
      target: 8, 
      unit: "hours" 
    },
    { 
      label: "Calories Burned", 
      value: todayEntry?.calories_burned || 420, 
      target: 500, 
      unit: "kcal" 
    }
  ];

  const handleQuickAction = (type: 'exercise' | 'water' | 'vitals') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleModalSubmit = async (data: any) => {
    let success = false;
    
    try {
      switch (modalType) {
        case 'exercise':
          success = await logExercise(data.caloriesBurned, data.notes);
          break;
        case 'water':
          success = await addWaterIntake(data); // data is the amount in ml
          break;
        case 'vitals':
          success = await recordVitals(data);
          break;
      }
      
      if (success) {
        refetch(); // Refresh the data
      }
      
      return success;
    } catch (error) {
      console.error('Error submitting health data:', error);
      return false;
    }
  };

  const calculateHealthScore = () => {
    if (!todayEntry) return 75; // Default score
    
    let score = 0;
    let factors = 0;
    
    // Heart rate (60-100 normal)
    if (todayEntry.heart_rate) {
      if (todayEntry.heart_rate >= 60 && todayEntry.heart_rate <= 100) {
        score += 25;
      } else {
        score += 15;
      }
      factors++;
    }
    
    // Steps
    if (todayEntry.steps) {
      const stepsScore = Math.min((todayEntry.steps / 10000) * 25, 25);
      score += stepsScore;
      factors++;
    }
    
    // Water intake
    if (todayEntry.water_intake) {
      const waterScore = Math.min((todayEntry.water_intake / 2000) * 25, 25);
      score += waterScore;
      factors++;
    }
    
    // Sleep
    if (todayEntry.sleep_hours) {
      const sleepScore = Math.min((todayEntry.sleep_hours / 8) * 25, 25);
      score += sleepScore;
      factors++;
    }
    
    return factors > 0 ? Math.round(score / factors * 4) : 75;
  };

  const healthScore = calculateHealthScore();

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
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Health Tracker
              </h1>
              <p className="text-muted-foreground mt-2">
                Monitor your daily health metrics and wellness journey
              </p>
            </div>
            <Button 
              onClick={() => refetch()}
              variant="outline" 
              size="sm"
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>

          {/* Today's Date Badge */}
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm">
              Today: {new Date().toLocaleDateString()}
            </Badge>
            {todayEntry && (
              <Badge variant="outline" className="text-sm">
                Data Recorded
              </Badge>
            )}
          </div>

          {/* Vital Signs */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Vital Signs</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {vitals.map((vital) => {
                const IconComponent = vital.icon;
                return (
                  <Card key={vital.label} className="bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className={`p-2 rounded-lg ${vital.bgColor}`}>
                          <IconComponent className={`w-5 h-5 ${vital.color}`} />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {vital.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">{vital.label}</p>
                        <p className="text-2xl font-bold">
                          {vital.value} 
                          <span className="text-sm font-normal text-muted-foreground ml-1">
                            {vital.unit}
                          </span>
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Daily Metrics */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Daily Goals</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {metrics.map((metric) => {
                const percentage = (metric.value / metric.target) * 100;
                return (
                  <Card key={metric.label} className="bg-gradient-card border-0 shadow-card">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">{metric.label}</CardTitle>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <TrendingUp className="w-4 h-4" />
                          <span>{percentage.toFixed(0)}%</span>
                        </div>
                      </div>
                      <CardDescription>
                        {metric.value} / {metric.target} {metric.unit}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Progress value={Math.min(percentage, 100)} className="h-2" />
                      {percentage >= 100 && (
                        <Badge variant="default" className="mt-2 bg-green-500">
                          Goal Achieved! 🎉
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Health Score & Quick Actions */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="bg-gradient-primary text-white border-0 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-2xl">Health Score</CardTitle>
                <CardDescription className="text-white/80">
                  Overall health assessment based on your metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <div className="text-6xl font-bold">{healthScore}</div>
                  <div className="flex-1">
                    <div className="text-sm mb-2">
                      {healthScore >= 90 ? 'Excellent' : 
                       healthScore >= 75 ? 'Good' : 
                       healthScore >= 60 ? 'Fair' : 'Needs Improvement'}
                    </div>
                    <Progress value={healthScore} className="h-3" />
                    <div className="text-sm mt-2 text-white/80">
                      {healthScore >= 90 ? 'Outstanding! Keep up the excellent work!' :
                       healthScore >= 75 ? 'Great job! Your health metrics are looking good.' :
                       healthScore >= 60 ? 'Good progress! Consider improving your daily habits.' :
                       'Focus on improving your daily health habits.'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => handleQuickAction('exercise')}
                  className="w-full justify-start bg-white/20 hover:bg-white/30 text-white border-0"
                  size="lg"
                >
                  <Activity className="w-5 h-5 mr-2" />
                  Log Exercise
                </Button>
                <Button 
                  onClick={() => handleQuickAction('water')}
                  className="w-full justify-start bg-white/20 hover:bg-white/30 text-white border-0"
                  size="lg"
                >
                  <Droplet className="w-5 h-5 mr-2" />
                  Add Water Intake
                </Button>
                <Button 
                  onClick={() => handleQuickAction('vitals')}
                  className="w-full justify-start bg-white/20 hover:bg-white/30 text-white border-0"
                  size="lg"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Record Vitals
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Notes */}
          {todayEntry?.notes && (
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle>Today's Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {todayEntry.notes}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <QuickActionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type={modalType}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}
