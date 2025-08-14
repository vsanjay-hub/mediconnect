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
import { Shield, Users, Heart, Umbrella, FileText, Phone, Calculator, CheckCircle, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Insurance() {
  const [calculatorModalOpen, setCalculatorModalOpen] = useState(false);
  const [buyNowModalOpen, setBuyNowModalOpen] = useState(false);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [expertModalOpen, setExpertModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const { toast } = useToast();

  const [calculatorForm, setCalculatorForm] = useState({
    age: '',
    familySize: '1',
    medicalHistory: '',
    coverage: '',
    city: ''
  });

  const [buyForm, setBuyForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    occupation: '',
    nomineeName: '',
    nomineeRelation: '',
    medicalHistory: ''
  });

  const [claimForm, setClaimForm] = useState({
    policyNumber: '',
    claimantName: '',
    phone: '',
    email: '',
    hospitalName: '',
    admissionDate: '',
    dischargeDate: '',
    claimAmount: '',
    description: ''
  });

  const [expertForm, setExpertForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    age: '',
    familySize: '',
    budget: '',
    preferredTime: ''
  });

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

  const handleCalculate = (plan: any) => {
    setSelectedPlan(plan);
    setCalculatorModalOpen(true);
  };

  const handleBuyNow = (plan: any) => {
    setSelectedPlan(plan);
    setBuyNowModalOpen(true);
  };

  const handleCalculatorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple premium calculation based on age and family size
    const baseAge = parseInt(calculatorForm.age);
    const familySize = parseInt(calculatorForm.familySize);
    let premium = selectedPlan ? parseInt(selectedPlan.premium.replace(/[^0-9]/g, '')) : 8999;
    
    // Age factor
    if (baseAge > 60) premium *= 1.5;
    else if (baseAge > 45) premium *= 1.3;
    else if (baseAge > 35) premium *= 1.1;
    
    // Family size factor
    if (familySize > 1) premium = premium * familySize * 0.8;
    
    // Medical history factor
    if (calculatorForm.medicalHistory.toLowerCase().includes('diabetes') || 
        calculatorForm.medicalHistory.toLowerCase().includes('hypertension')) {
      premium *= 1.2;
    }

    toast({
      title: "Premium Calculated!",
      description: `Estimated premium: ₹${Math.round(premium).toLocaleString()} per year`,
    });
    
    setCalculatorModalOpen(false);
    setCalculatorForm({
      age: '',
      familySize: '1',
      medicalHistory: '',
      coverage: '',
      city: ''
    });
  };

  const handleBuySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Application Submitted!",
      description: "Your insurance application has been submitted. Our team will contact you within 24 hours for verification.",
    });
    
    setBuyNowModalOpen(false);
    setBuyForm({
      fullName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      address: '',
      occupation: '',
      nomineeName: '',
      nomineeRelation: '',
      medicalHistory: ''
    });
  };

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Claim Filed Successfully!",
      description: "Your claim has been registered. You'll receive an email with the claim number and next steps.",
    });
    
    setClaimModalOpen(false);
    setClaimForm({
      policyNumber: '',
      claimantName: '',
      phone: '',
      email: '',
      hospitalName: '',
      admissionDate: '',
      dischargeDate: '',
      claimAmount: '',
      description: ''
    });
  };

  const handleExpertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Consultation Scheduled!",
      description: "Our insurance expert will call you at your preferred time to discuss the best plan for you.",
    });
    
    setExpertModalOpen(false);
    setExpertForm({
      fullName: '',
      phone: '',
      email: '',
      age: '',
      familySize: '',
      budget: '',
      preferredTime: ''
    });
  };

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
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleCalculate(plan)}
                  >
                    <Calculator className="w-4 h-4 mr-1" />
                    Calculate
                  </Button>
                  <Button 
                    size="sm" 
                    className={`flex-1 ${plan.recommended ? 'bg-gradient-primary' : 'bg-gradient-secondary'} hover:opacity-90`}
                    onClick={() => handleBuyNow(plan)}
                  >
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
              <Button 
                variant="secondary" 
                className="w-full mt-4"
                onClick={() => setClaimModalOpen(true)}
              >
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
              <Button 
                variant="secondary" 
                className="w-full"
                onClick={() => setExpertModalOpen(true)}
              >
                Talk to Expert
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Premium Calculator Modal */}
      <Dialog open={calculatorModalOpen} onOpenChange={setCalculatorModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Premium Calculator - {selectedPlan?.name}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleCalculatorSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                value={calculatorForm.age}
                onChange={(e) => setCalculatorForm(prev => ({ ...prev, age: e.target.value }))}
                placeholder="35"
                min="18"
                max="80"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="familySize">Family Size *</Label>
              <Select 
                value={calculatorForm.familySize}
                onValueChange={(value) => setCalculatorForm(prev => ({ ...prev, familySize: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select family size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Individual</SelectItem>
                  <SelectItem value="2">Self + Spouse</SelectItem>
                  <SelectItem value="3">Self + Spouse + 1 Child</SelectItem>
                  <SelectItem value="4">Self + Spouse + 2 Children</SelectItem>
                  <SelectItem value="5">Self + Spouse + Children + 1 Parent</SelectItem>
                  <SelectItem value="6">Self + Spouse + Children + Parents</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={calculatorForm.city}
                onChange={(e) => setCalculatorForm(prev => ({ ...prev, city: e.target.value }))}
                placeholder="Mumbai"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverage">Preferred Coverage *</Label>
              <Select 
                value={calculatorForm.coverage}
                onValueChange={(value) => setCalculatorForm(prev => ({ ...prev, coverage: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select coverage amount" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="300000">₹3 Lakhs</SelectItem>
                  <SelectItem value="500000">₹5 Lakhs</SelectItem>
                  <SelectItem value="1000000">₹10 Lakhs</SelectItem>
                  <SelectItem value="1500000">₹15 Lakhs</SelectItem>
                  <SelectItem value="2000000">₹20 Lakhs</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="medicalHistory">Medical History</Label>
              <Textarea
                id="medicalHistory"
                value={calculatorForm.medicalHistory}
                onChange={(e) => setCalculatorForm(prev => ({ ...prev, medicalHistory: e.target.value }))}
                placeholder="Any pre-existing conditions (diabetes, hypertension, etc.)"
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={() => setCalculatorModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-gradient-primary hover:opacity-90">
                Calculate Premium
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Buy Now Modal */}
      <Dialog open={buyNowModalOpen} onOpenChange={setBuyNowModalOpen}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Apply for {selectedPlan?.name}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleBuySubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={buyForm.fullName}
                onChange={(e) => setBuyForm(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={buyForm.email}
                onChange={(e) => setBuyForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={buyForm.phone}
                onChange={(e) => setBuyForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={buyForm.dateOfBirth}
                onChange={(e) => setBuyForm(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Textarea
                id="address"
                value={buyForm.address}
                onChange={(e) => setBuyForm(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Complete address with pincode"
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="occupation">Occupation *</Label>
              <Input
                id="occupation"
                value={buyForm.occupation}
                onChange={(e) => setBuyForm(prev => ({ ...prev, occupation: e.target.value }))}
                placeholder="Software Engineer"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nomineeName">Nominee Name *</Label>
                <Input
                  id="nomineeName"
                  value={buyForm.nomineeName}
                  onChange={(e) => setBuyForm(prev => ({ ...prev, nomineeName: e.target.value }))}
                  placeholder="Jane Doe"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="nomineeRelation">Relation *</Label>
                <Select 
                  value={buyForm.nomineeRelation}
                  onValueChange={(value) => setBuyForm(prev => ({ ...prev, nomineeRelation: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Relation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spouse">Spouse</SelectItem>
                    <SelectItem value="child">Child</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="sibling">Sibling</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="medicalHistory">Medical History</Label>
              <Textarea
                id="medicalHistory"
                value={buyForm.medicalHistory}
                onChange={(e) => setBuyForm(prev => ({ ...prev, medicalHistory: e.target.value }))}
                placeholder="Any pre-existing medical conditions"
                rows={3}
              />
            </div>

            <div className="p-4 bg-primary/10 rounded-lg">
              <div className="text-lg font-semibold text-primary">{selectedPlan?.premium} per year</div>
              <div className="text-sm text-muted-foreground">Coverage: {selectedPlan?.coverage}</div>
            </div>

            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={() => setBuyNowModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-gradient-primary hover:opacity-90">
                <CreditCard className="w-4 h-4 mr-2" />
                Apply Now
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Claim Modal */}
      <Dialog open={claimModalOpen} onOpenChange={setClaimModalOpen}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>File Insurance Claim</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleClaimSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="policyNumber">Policy Number *</Label>
              <Input
                id="policyNumber"
                value={claimForm.policyNumber}
                onChange={(e) => setClaimForm(prev => ({ ...prev, policyNumber: e.target.value }))}
                placeholder="POL123456789"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="claimantName">Claimant Name *</Label>
              <Input
                id="claimantName"
                value={claimForm.claimantName}
                onChange={(e) => setClaimForm(prev => ({ ...prev, claimantName: e.target.value }))}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="claimPhone">Phone Number *</Label>
              <Input
                id="claimPhone"
                type="tel"
                value={claimForm.phone}
                onChange={(e) => setClaimForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="claimEmail">Email *</Label>
              <Input
                id="claimEmail"
                type="email"
                value={claimForm.email}
                onChange={(e) => setClaimForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hospitalName">Hospital Name *</Label>
              <Input
                id="hospitalName"
                value={claimForm.hospitalName}
                onChange={(e) => setClaimForm(prev => ({ ...prev, hospitalName: e.target.value }))}
                placeholder="City Hospital"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="admissionDate">Admission Date *</Label>
                <Input
                  id="admissionDate"
                  type="date"
                  value={claimForm.admissionDate}
                  onChange={(e) => setClaimForm(prev => ({ ...prev, admissionDate: e.target.value }))}
                  max={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="dischargeDate">Discharge Date</Label>
                <Input
                  id="dischargeDate"
                  type="date"
                  value={claimForm.dischargeDate}
                  onChange={(e) => setClaimForm(prev => ({ ...prev, dischargeDate: e.target.value }))}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="claimAmount">Claim Amount (₹) *</Label>
              <Input
                id="claimAmount"
                type="number"
                value={claimForm.claimAmount}
                onChange={(e) => setClaimForm(prev => ({ ...prev, claimAmount: e.target.value }))}
                placeholder="50000"
                min="1"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description of Treatment *</Label>
              <Textarea
                id="description"
                value={claimForm.description}
                onChange={(e) => setClaimForm(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Brief description of the medical treatment"
                rows={3}
                required
              />
            </div>

            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={() => setClaimModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-gradient-primary hover:opacity-90">
                <FileText className="w-4 h-4 mr-2" />
                File Claim
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Expert Consultation Modal */}
      <Dialog open={expertModalOpen} onOpenChange={setExpertModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Talk to Insurance Expert</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleExpertSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="expertName">Full Name *</Label>
              <Input
                id="expertName"
                value={expertForm.fullName}
                onChange={(e) => setExpertForm(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expertPhone">Phone Number *</Label>
              <Input
                id="expertPhone"
                type="tel"
                value={expertForm.phone}
                onChange={(e) => setExpertForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expertEmail">Email</Label>
              <Input
                id="expertEmail"
                type="email"
                value={expertForm.email}
                onChange={(e) => setExpertForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="john@example.com"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expertAge">Age *</Label>
                <Input
                  id="expertAge"
                  type="number"
                  value={expertForm.age}
                  onChange={(e) => setExpertForm(prev => ({ ...prev, age: e.target.value }))}
                  placeholder="35"
                  min="18"
                  max="80"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="expertFamilySize">Family Size *</Label>
                <Select 
                  value={expertForm.familySize}
                  onValueChange={(value) => setExpertForm(prev => ({ ...prev, familySize: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4</SelectItem>
                    <SelectItem value="5">5+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="budget">Budget Range *</Label>
              <Select 
                value={expertForm.budget}
                onValueChange={(value) => setExpertForm(prev => ({ ...prev, budget: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                  <SelectItem value="10000-20000">₹10,000 - ₹20,000</SelectItem>
                  <SelectItem value="20000-30000">₹20,000 - ₹30,000</SelectItem>
                  <SelectItem value="30000+">₹30,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferredTime">Preferred Call Time *</Label>
              <Select 
                value={expertForm.preferredTime}
                onValueChange={(value) => setExpertForm(prev => ({ ...prev, preferredTime: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12 PM - 5 PM)</SelectItem>
                  <SelectItem value="evening">Evening (5 PM - 8 PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={() => setExpertModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-gradient-primary hover:opacity-90">
                Schedule Call
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
