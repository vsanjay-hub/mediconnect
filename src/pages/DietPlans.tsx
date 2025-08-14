import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Apple, Clock, Users, Star, ChefHat, Target } from "lucide-react";

export default function DietPlans() {
  const dietPlans = [
    {
      id: "DIET001",
      name: "Weight Loss Plan",
      description: "Balanced diet plan designed for healthy weight loss",
      duration: "8 weeks",
      calories: "1500 kcal/day",
      price: "₹2,999",
      rating: 4.8,
      subscribers: 1200,
      category: "Weight Management",
      features: ["Personalized meals", "WhatsApp support", "Progress tracking"]
    },
    {
      id: "DIET002",
      name: "Diabetic Friendly",
      description: "Low glycemic index meals for diabetes management",
      duration: "12 weeks", 
      calories: "1800 kcal/day",
      price: "₹3,499",
      rating: 4.9,
      subscribers: 850,
      category: "Medical",
      features: ["Sugar-free recipes", "Doctor approved", "Blood sugar tracking"]
    },
    {
      id: "DIET003",
      name: "Heart Healthy",
      description: "Low sodium, high fiber diet for cardiovascular health",
      duration: "10 weeks",
      calories: "1700 kcal/day", 
      price: "₹2,799",
      rating: 4.7,
      subscribers: 650,
      category: "Medical",
      features: ["Low sodium", "Omega-3 rich", "Cardiologist approved"]
    },
    {
      id: "DIET004",
      name: "Muscle Building",
      description: "High protein diet plan for muscle gain and strength",
      duration: "12 weeks",
      calories: "2500 kcal/day",
      price: "₹3,999",
      rating: 4.6,
      subscribers: 900,
      category: "Fitness",
      features: ["High protein", "Pre/post workout meals", "Supplement guide"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Diet Plans
          </h1>
          <p className="text-muted-foreground">
            Personalized nutrition plans designed by certified nutritionists
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-2">
              {dietPlans.map((plan) => (
                <Card key={plan.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="mb-2">
                        {plan.category}
                      </Badge>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{plan.price}</div>
                        <div className="text-sm text-muted-foreground">per plan</div>
                      </div>
                    </div>
                    
                    <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                    <CardDescription className="text-sm mb-3">
                      {plan.description}
                    </CardDescription>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{plan.rating}</span>
                        <span className="text-muted-foreground">({plan.subscribers})</span>
                      </div>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>{plan.subscribers} subscribers</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{plan.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-primary" />
                        <span>{plan.calories}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-sm mb-2">Plan Features:</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex space-x-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        View Details
                      </Button>
                      <Button size="sm" className="flex-1 bg-gradient-primary hover:opacity-90">
                        Subscribe
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Custom Diet Plan</CardTitle>
                <CardDescription>
                  Get a personalized diet plan based on your health profile
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-gradient-primary hover:opacity-90">
                  <ChefHat className="w-4 h-4 mr-2" />
                  Create Custom Plan
                </Button>
                <div className="text-sm text-muted-foreground">
                  • Health assessment included
                  • Nutritionist consultation
                  • 24/7 WhatsApp support
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Free Consultation</CardTitle>
                <CardDescription className="text-white/80">
                  Talk to our certified nutritionists
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">
                  Book Consultation
                </Button>
                <div className="text-sm text-white/80 mt-3">
                  Available Mon-Sat, 9 AM - 7 PM
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Diet Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="flex items-center space-x-2">
                    <Apple className="w-4 h-4 text-primary" />
                    <span>Weight Management</span>
                  </span>
                  <Badge variant="outline">4 plans</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span>Medical</span>
                  </span>
                  <Badge variant="outline">6 plans</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-primary" />
                    <span>Fitness</span>
                  </span>
                  <Badge variant="outline">3 plans</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}