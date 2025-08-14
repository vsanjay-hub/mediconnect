import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Heart, Umbrella, FileText, Phone, Calculator } from "lucide-react";

export default function Insurance() {
  const insurancePlans = [
    {
      id: "INS001",
      name: "Individual Health Insurance",
      description: "Comprehensive coverage for individual medical expenses",
      coverage: "₹5,00,000",
      premium: "₹8,999",
      period: "per year",
      features: [
        "Cashless treatment at 5000+ hospitals",
        "Pre & post hospitalization coverage",
        "Day care procedures covered",
        "Annual health checkup",
        "No waiting period for accidents"
      ],
      recommended: false
    },
    {
      id: "INS002",
      name: "Family Health Insurance", 
      description: "Complete protection for your entire family",
      coverage: "₹10,00,000",
      premium: "₹15,999",
      period: "per year",
      features: [
        "Coverage for family of 4",
        "Maternity and newborn coverage",
        "Critical illness cover",
        "Emergency ambulance",
        "Automatic restoration of sum insured",
        "Wellness benefits included"
      ],
      recommended: true
    },
    {
      id: "INS003",
      name: "Senior Citizen Insurance",
      description: "Specialized coverage for elderly citizens (60+ years)",
      coverage: "₹3,00,000", 
      premium: "₹12,499",
      period: "per year",
      features: [
        "No medical checkup up to 70 years",
        "Pre-existing disease covered after 2 years",
        "Domiciliary treatment covered",
        "Ayush treatments included",
        "Dental and optical care"
      ],
      recommended: false
    }
  ];

  const claimSteps = [
    {
      step: 1,
      title: "Inform Us",
      description: "Call our 24/7 helpline or use WhatsApp"
    },
    {
      step: 2, 
      title: "Hospital Admission",
      description: "Show your policy card at network hospitals"
    },
    {
      step: 3,
      title: "Cashless Treatment", 
      description: "Get treated without paying upfront"
    },
    {
      step: 4,
      title: "Claim Settlement",
      description: "We handle the paperwork and settlement"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Health Insurance (₹)
          </h1>
          <p className="text-muted-foreground">
            Protect your family's health and finances with our comprehensive insurance plans
          </p>
        </div>

        {/* Insurance Plans */}
        <div className="grid gap-6 lg:grid-cols-3 mb-12">
          {insurancePlans.map((plan) => (
            <Card key={plan.id} className={`bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all relative ${plan.recommended ? 'ring-2 ring-primary' : ''}`}>
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-primary text-white px-4 py-1">
                    <Heart className="w-3 h-3 mr-1" />
                    Recommended
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-primary/10 flex items-center justify-center mb-4">
                  {plan.id === "INS001" && <Shield className="w-8 h-8 text-primary" />}
                  {plan.id === "INS002" && <Users className="w-8 h-8 text-primary" />}
                  {plan.id === "INS003" && <Umbrella className="w-8 h-8 text-primary" />}
                </div>
                
                <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-sm mb-4">
                  {plan.description}
                </CardDescription>
                
                <div className="space-y-2">
                  <div>
                    <div className="text-sm text-muted-foreground">Coverage Amount</div>
                    <div className="text-2xl font-bold text-primary">{plan.coverage}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Premium</div>
                    <div className="text-lg font-semibold">{plan.premium} <span className="text-sm text-muted-foreground">{plan.period}</span></div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <div className="flex-shrink-0 w-4 h-4 rounded-full bg-gradient-primary/20 flex items-center justify-center mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex space-x-2 pt-4">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Calculator className="w-4 h-4 mr-1" />
                    Calculate
                  </Button>
                  <Button size="sm" className={`flex-1 ${plan.recommended ? 'bg-gradient-primary' : 'bg-gradient-secondary'} hover:opacity-90`}>
                    Buy Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Claim Process */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Easy Claim Process
          </h2>
          
          <div className="grid gap-6 md:grid-cols-4">
            {claimSteps.map((step) => (
              <Card key={step.step} className="bg-gradient-card border-0 shadow-card text-center">
                <CardHeader className="pb-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gradient-primary text-white flex items-center justify-center text-xl font-bold mb-3">
                    {step.step}
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{step.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Support Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-gradient-primary text-white border-0">
            <CardHeader>
              <CardTitle className="text-2xl">24/7 Claim Support</CardTitle>
              <CardDescription className="text-white/80">
                Our dedicated team is always here to help with your insurance claims
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5" />
                <div>
                  <div className="font-semibold">Emergency Helpline</div>
                  <div className="text-white/80">1800-123-4567</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5" />
                <div>
                  <div className="font-semibold">WhatsApp Support</div>
                  <div className="text-white/80">+91 98765 43210</div>
                </div>
              </div>
              <Button variant="secondary" className="w-full mt-4">
                File a Claim
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-secondary text-white border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Need Help Choosing?</CardTitle>
              <CardDescription className="text-white/80">
                Let our insurance experts help you find the perfect plan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-sm">✓ Free consultation</div>
                <div className="text-sm">✓ Personalized recommendations</div>
                <div className="text-sm">✓ Compare multiple plans</div>
                <div className="text-sm">✓ Instant policy issuance</div>
              </div>
              <Button variant="secondary" className="w-full">
                Talk to Expert
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}