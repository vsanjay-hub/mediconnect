import { useState } from "react";
import { Navbar } from "@/components/ui/navbar-enhanced";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Apple, Clock, Users, Star, ChefHat, Target, CheckCircle, X, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DietPlans() {
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [subscribeModalOpen, setSubscribeModalOpen] = useState(false);
  const [customPlanModalOpen, setCustomPlanModalOpen] = useState(false);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const { toast } = useToast();

  const [subscriptionForm, setSubscriptionForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    startDate: '',
    goals: '',
    dietaryRestrictions: '',
    medicalConditions: ''
  });

  const [consultationForm, setConsultationForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    healthGoals: '',
    currentDiet: ''
  });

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
      features: ["Personalized meals", "WhatsApp support", "Progress tracking"],
      detailedFeatures: [
        "Weekly meal plans with 3 meals + 2 snacks",
        "Grocery shopping lists",
        "Recipe instructions with cooking videos",
        "24/7 WhatsApp support from nutritionists",
        "Weekly progress tracking calls",
        "Meal replacement options for busy days",
        "Exercise recommendations",
        "Access to mobile app with calorie tracker"
      ],
      sampleMeals: [
        "Breakfast: Oats with berries and nuts",
        "Lunch: Grilled chicken salad with quinoa", 
        "Dinner: Baked fish with roasted vegetables",
        "Snacks: Greek yogurt, mixed nuts"
      ]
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
      features: ["Sugar-free recipes", "Doctor approved", "Blood sugar tracking"],
      detailedFeatures: [
        "Low glycemic index meal plans",
        "Carbohydrate counting guidance",
        "Blood sugar monitoring tips",
        "Doctor-approved recipes",
        "Diabetic-friendly snack options",
        "Meal timing recommendations",
        "Emergency food substitutions",
        "Monthly dietitian consultations"
      ],
      sampleMeals: [
        "Breakfast: Vegetable upma with mint chutney",
        "Lunch: Brown rice with dal and vegetables",
        "Dinner: Grilled paneer with cauliflower rice",
        "Snacks: Roasted chickpeas, cucumber slices"
      ]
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
      features: ["Low sodium", "Omega-3 rich", "Cardiologist approved"],
      detailedFeatures: [
        "DASH diet principles",
        "Low sodium recipes (< 2300mg/day)",
        "Omega-3 rich meal plans",
        "High fiber foods emphasis",
        "Heart-healthy cooking techniques",
        "Cholesterol management tips",
        "Portion control guidance",
        "Cardiologist-reviewed plans"
      ],
      sampleMeals: [
        "Breakfast: Oatmeal with walnuts and berries",
        "Lunch: Salmon salad with avocado",
        "Dinner: Lentil soup with whole grain bread",
        "Snacks: Almonds, apple slices"
      ]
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
      features: ["High protein", "Pre/post workout meals", "Supplement guide"],
      detailedFeatures: [
        "High protein meals (1.6-2.2g per kg body weight)",
        "Pre and post-workout nutrition",
        "Supplement recommendations",
        "Muscle recovery meal plans",
        "Timing-based nutrition",
        "Creatine and protein shake recipes",
        "Bulk cooking strategies",
        "Performance tracking metrics"
      ],
      sampleMeals: [
        "Breakfast: Protein pancakes with eggs",
        "Lunch: Chicken quinoa bowl with vegetables",
        "Dinner: Lean beef with sweet potato",
        "Snacks: Protein shake, Greek yogurt with nuts"
      ]
    }
  ];

  const handleViewDetails = (plan: any) => {
    setSelectedPlan(plan);
    setDetailsModalOpen(true);
  };

  const handleSubscribe = (plan: any) => {
    setSelectedPlan(plan);
    setSubscribeModalOpen(true);
  };

  const handleSubscriptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally send data to your backend
    toast({
      title: "Subscription Successful!",
      description: `You've successfully subscribed to ${selectedPlan?.name}. Our nutritionist will contact you within 24 hours.`,
    });

    setSubscribeModalOpen(false);
    setSubscriptionForm({
      fullName: '',
      email: '',
      phone: '',
      startDate: '',
      goals: '',
      dietaryRestrictions: '',
      medicalConditions: ''
    });
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Consultation Booked!",
      description: "Your free consultation has been scheduled. Our nutritionist will call you at the preferred time.",
    });

    setConsultationModalOpen(false);
    setConsultationForm({
      fullName: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      healthGoals: '',
      currentDiet: ''
    });
  };

  const handleCustomPlan = () => {
    setCustomPlanModalOpen(true);
  };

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
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleViewDetails(plan)}
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-gradient-primary hover:opacity-90"
                        onClick={() => handleSubscribe(plan)}
                      >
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
                <Button 
                  className="w-full bg-gradient-primary hover:opacity-90"
                  onClick={handleCustomPlan}
                >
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
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={() => setConsultationModalOpen(true)}
                >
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

      {/* Plan Details Modal */}
      <Dialog open={detailsModalOpen} onOpenChange={setDetailsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ChefHat className="w-5 h-5" />
              {selectedPlan?.name} - Details
            </DialogTitle>
          </DialogHeader>
          
          {selectedPlan && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{selectedPlan.price}</div>
                  <div className="text-sm text-muted-foreground">Total Cost</div>
                </div>
                <div className="text-center p-3 bg-secondary/10 rounded-lg">
                  <div className="text-2xl font-bold text-secondary">{selectedPlan.duration}</div>
                  <div className="text-sm text-muted-foreground">Duration</div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">What's Included:</h3>
                <ul className="space-y-2">
                  {selectedPlan.detailedFeatures?.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Sample Meals:</h3>
                <ul className="space-y-2">
                  {selectedPlan.sampleMeals?.map((meal: string, index: number) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      • {meal}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setDetailsModalOpen(false)}
                >
                  Close
                </Button>
                <Button 
                  className="flex-1 bg-gradient-primary hover:opacity-90"
                  onClick={() => {
                    setDetailsModalOpen(false);
                    handleSubscribe(selectedPlan);
                  }}
                >
                  Subscribe Now
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Subscription Modal */}
      <Dialog open={subscribeModalOpen} onOpenChange={setSubscribeModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Subscribe to {selectedPlan?.name}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubscriptionSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={subscriptionForm.fullName}
                onChange={(e) => setSubscriptionForm(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={subscriptionForm.email}
                onChange={(e) => setSubscriptionForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={subscriptionForm.phone}
                onChange={(e) => setSubscriptionForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="startDate">Preferred Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={subscriptionForm.startDate}
                onChange={(e) => setSubscriptionForm(prev => ({ ...prev, startDate: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="goals">Health Goals</Label>
              <Textarea
                id="goals"
                value={subscriptionForm.goals}
                onChange={(e) => setSubscriptionForm(prev => ({ ...prev, goals: e.target.value }))}
                placeholder="Describe your health and fitness goals..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dietaryRestrictions">Dietary Restrictions</Label>
              <Input
                id="dietaryRestrictions"
                value={subscriptionForm.dietaryRestrictions}
                onChange={(e) => setSubscriptionForm(prev => ({ ...prev, dietaryRestrictions: e.target.value }))}
                placeholder="Vegetarian, allergies, etc."
              />
            </div>

            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={() => setSubscribeModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-gradient-primary hover:opacity-90">
                Subscribe - {selectedPlan?.price}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Consultation Modal */}
      <Dialog open={consultationModalOpen} onOpenChange={setConsultationModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Book Free Consultation</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleConsultationSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="consultationName">Full Name *</Label>
              <Input
                id="consultationName"
                value={consultationForm.fullName}
                onChange={(e) => setConsultationForm(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="consultationEmail">Email *</Label>
              <Input
                id="consultationEmail"
                type="email"
                value={consultationForm.email}
                onChange={(e) => setConsultationForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="consultationPhone">Phone Number *</Label>
              <Input
                id="consultationPhone"
                type="tel"
                value={consultationForm.phone}
                onChange={(e) => setConsultationForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="preferredDate">Preferred Date *</Label>
                <Input
                  id="preferredDate"
                  type="date"
                  value={consultationForm.preferredDate}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, preferredDate: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="preferredTime">Preferred Time *</Label>
                <Select 
                  value={consultationForm.preferredTime}
                  onValueChange={(value) => setConsultationForm(prev => ({ ...prev, preferredTime: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">9:00 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                    <SelectItem value="14:00">2:00 PM</SelectItem>
                    <SelectItem value="15:00">3:00 PM</SelectItem>
                    <SelectItem value="16:00">4:00 PM</SelectItem>
                    <SelectItem value="17:00">5:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="healthGoals">Health Goals</Label>
              <Textarea
                id="healthGoals"
                value={consultationForm.healthGoals}
                onChange={(e) => setConsultationForm(prev => ({ ...prev, healthGoals: e.target.value }))}
                placeholder="What do you want to achieve?"
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={() => setConsultationModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-gradient-primary hover:opacity-90">
                Book Consultation
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Custom Plan Modal */}
      <Dialog open={customPlanModalOpen} onOpenChange={setCustomPlanModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Custom Diet Plan</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Our nutritionists will create a personalized diet plan based on your health assessment and goals.
            </p>
            
            <div className="space-y-2">
              <h4 className="font-medium">What's included:</h4>
              <ul className="text-sm space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Comprehensive health assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  One-on-one nutritionist consultation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Personalized meal plans
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  24/7 WhatsApp support
                </li>
              </ul>
            </div>

            <div className="p-4 bg-primary/10 rounded-lg">
              <div className="text-2xl font-bold text-primary">₹4,999</div>
              <div className="text-sm text-muted-foreground">Complete custom plan</div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setCustomPlanModalOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-gradient-primary hover:opacity-90"
                onClick={() => {
                  setCustomPlanModalOpen(false);
                  setConsultationModalOpen(true);
                  toast({
                    title: "Great Choice!",
                    description: "Let's start with a free consultation to understand your needs.",
                  });
                }}
              >
                Get Started
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
