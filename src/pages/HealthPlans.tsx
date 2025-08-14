import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Check, Users, Crown, Heart, Zap } from "lucide-react";

export default function HealthPlans() {
  const healthPlans = [
    {
      id: "HEALTH001",
      name: "Basic Care",
      description: "Essential healthcare coverage for individuals",
      price: "₹299",
      period: "per month",
      popular: false,
      features: [
        "2 Doctor consultations/month",
        "Basic health checkup annually",
        "Prescription management",
        "WhatsApp support",
        "Emergency helpline"
      ],
      color: "border-primary"
    },
    {
      id: "HEALTH002", 
      name: "Family Plus",
      description: "Comprehensive healthcare for families up to 4 members",
      price: "₹599",
      period: "per month",
      popular: true,
      features: [
        "Unlimited doctor consultations",
        "Quarterly health checkups",
        "Family health tracking",
        "Medicine reminders",
        "Lab test discounts (20%)",
        "24/7 emergency support",
        "Specialist consultations"
      ],
      color: "border-secondary"
    },
    {
      id: "HEALTH003",
      name: "Premium Care",
      description: "Complete healthcare solution with premium benefits",
      price: "₹999",
      period: "per month", 
      popular: false,
      features: [
        "Everything in Family Plus",
        "Monthly comprehensive checkups",
        "Home healthcare services",
        "Diagnostic tests included",
        "Nutrition consultations",
        "Mental health support",
        "Health insurance guidance",
        "Priority appointments"
      ],
      color: "border-accent"
    }
  ];

  const additionalServices = [
    {
      name: "Mental Health Support",
      description: "Counseling and therapy sessions",
      price: "₹199/session"
    },
    {
      name: "Home Healthcare",
      description: "Nursing and physiotherapy at home", 
      price: "₹399/visit"
    },
    {
      name: "Lab Tests at Home",
      description: "Sample collection from your doorstep",
      price: "₹99 collection fee"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Health Plans
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect healthcare plan for you and your family. All plans include WhatsApp support and emergency assistance.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-12">
          {healthPlans.map((plan) => (
            <Card key={plan.id} className={`bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all relative ${plan.popular ? 'scale-105' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-secondary text-white px-4 py-1">
                    <Crown className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="mb-4">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-primary/10 flex items-center justify-center mb-4`}>
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {plan.description}
                  </CardDescription>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-1">{plan.price}</div>
                  <div className="text-sm text-muted-foreground">{plan.period}</div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-primary/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full mt-6 ${plan.popular ? 'bg-gradient-secondary hover:opacity-90' : 'bg-gradient-primary hover:opacity-90'}`}
                >
                  {plan.popular ? 'Choose Popular Plan' : 'Get Started'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Additional Services
          </h2>
          <p className="text-center text-muted-foreground mb-8">
            Enhance your healthcare experience with our premium services
          </p>
          
          <div className="grid gap-6 md:grid-cols-3">
            {additionalServices.map((service, index) => (
              <Card key={index} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 rounded-lg bg-gradient-primary/10">
                      {index === 0 && <Heart className="w-6 h-6 text-primary" />}
                      {index === 1 && <Users className="w-6 h-6 text-primary" />}
                      {index === 2 && <Zap className="w-6 h-6 text-primary" />}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {service.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-primary">{service.price}</span>
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-secondary text-white border-0 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl">Need Help Choosing?</CardTitle>
              <CardDescription className="text-white/80">
                Our healthcare advisors are here to help you select the perfect plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" size="lg" className="mr-4">
                Chat with Advisor
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary">
                Compare Plans
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}