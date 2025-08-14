import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity, Heart, Droplet, Thermometer, Weight, TrendingUp } from "lucide-react";

export default function HealthTracker() {
  const vitals = [
    {
      icon: Heart,
      label: "Heart Rate",
      value: "72",
      unit: "bpm",
      status: "Normal",
      color: "text-red-500",
      bgColor: "bg-red-500/10"
    },
    {
      icon: Droplet,
      label: "Blood Pressure", 
      value: "120/80",
      unit: "mmHg",
      status: "Optimal",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Thermometer,
      label: "Body Temperature",
      value: "98.6",
      unit: "°F",
      status: "Normal",
      color: "text-orange-500", 
      bgColor: "bg-orange-500/10"
    },
    {
      icon: Weight,
      label: "Weight",
      value: "68.5",
      unit: "kg",
      status: "Healthy",
      color: "text-green-500",
      bgColor: "bg-green-500/10"
    }
  ];

  const metrics = [
    { label: "Daily Steps", value: 8420, target: 10000, unit: "steps" },
    { label: "Water Intake", value: 6, target: 8, unit: "glasses" },
    { label: "Sleep Hours", value: 7.5, target: 8, unit: "hours" },
    { label: "Calories Burned", value: 420, target: 500, unit: "kcal" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Health Tracker
          </h1>
          <p className="text-muted-foreground">
            Monitor your vital signs and health metrics in real-time
          </p>
        </div>

        <div className="grid gap-6">
          {/* Vital Signs */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Vital Signs</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {vitals.map((vital) => {
                const Icon = vital.icon;
                return (
                  <Card key={vital.label} className="bg-gradient-card border-0 shadow-card">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${vital.bgColor}`}>
                          <Icon className={`w-6 h-6 ${vital.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-sm font-medium text-muted-foreground">
                            {vital.label}
                          </CardTitle>
                          <div className="flex items-baseline space-x-1">
                            <span className="text-2xl font-bold">{vital.value}</span>
                            <span className="text-sm text-muted-foreground">{vital.unit}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <span className="text-sm font-medium text-green-600">{vital.status}</span>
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
                      <Progress value={percentage} className="h-2" />
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Health Score */}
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
                  <div className="text-6xl font-bold">85</div>
                  <div className="flex-1">
                    <div className="text-sm mb-2">Excellent</div>
                    <Progress value={85} className="h-3" />
                    <div className="text-sm mt-2 text-white/80">
                      Keep up the great work! Your health metrics are looking excellent.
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
                <button className="w-full p-3 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-left">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Log Exercise</span>
                  </div>
                </button>
                <button className="w-full p-3 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-left">
                  <div className="flex items-center space-x-2">
                    <Droplet className="w-5 h-5" />
                    <span>Add Water Intake</span>
                  </div>
                </button>
                <button className="w-full p-3 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-left">
                  <div className="flex items-center space-x-2">
                    <Heart className="w-5 h-5" />
                    <span>Record Vitals</span>
                  </div>
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}