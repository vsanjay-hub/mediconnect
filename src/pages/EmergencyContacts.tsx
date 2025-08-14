import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, MapPin, Clock, AlertTriangle, Plus, Heart, Ambulance } from "lucide-react";

export default function EmergencyContacts() {
  const emergencyServices = [
    {
      id: "EMR001",
      name: "National Emergency Helpline",
      number: "112",
      type: "Government",
      description: "All emergency services - Police, Fire, Medical",
      available: "24/7",
      icon: AlertTriangle,
      color: "bg-destructive"
    },
    {
      id: "EMR002",
      name: "Medical Emergency (Ambulance)",
      number: "108",
      type: "Medical",
      description: "Free ambulance service across India",
      available: "24/7",
      icon: Ambulance,
      color: "bg-gradient-primary"
    },
    {
      id: "EMR003",
      name: "Apollo Emergency",
      number: "1066",
      type: "Private",
      description: "Apollo Hospitals emergency helpline",
      available: "24/7",
      icon: Heart,
      color: "bg-gradient-secondary"
    },
    {
      id: "EMR004",
      name: "Women Helpline",
      number: "1091",
      type: "Government",
      description: "24/7 helpline for women in distress",
      available: "24/7",
      icon: Phone,
      color: "bg-accent"
    }
  ];

  const personalContacts = [
    {
      id: "PC001",
      name: "Dr. Priya Sharma",
      relation: "Primary Care Doctor",
      number: "+91 98765 43210",
      hospital: "Apollo Hospital, Bangalore",
      specialty: "Internal Medicine",
      available: "Mon-Sat, 9 AM - 6 PM"
    },
    {
      id: "PC002",
      name: "Priya Kumar",
      relation: "Spouse",
      number: "+91 98765 43211",
      hospital: "-",
      specialty: "Emergency Contact",
      available: "24/7"
    },
    {
      id: "PC003",
      name: "Rajesh Kumar Sr.",
      relation: "Father",
      number: "+91 98765 43212",
      hospital: "-",
      specialty: "Emergency Contact",
      available: "24/7"
    }
  ];

  const nearbyHospitals = [
    {
      id: "HSP001",
      name: "Apollo Hospital",
      address: "Bannerghatta Road, Bangalore",
      distance: "2.3 km",
      phone: "+91 80 2626 2626",
      emergency: "24/7",
      specialties: ["Cardiology", "Emergency", "ICU"]
    },
    {
      id: "HSP002",
      name: "Fortis Hospital",
      address: "Cunningham Road, Bangalore", 
      distance: "3.8 km",
      phone: "+91 80 6621 4444",
      emergency: "24/7",
      specialties: ["Emergency", "Trauma", "Neurology"]
    },
    {
      id: "HSP003",
      name: "Manipal Hospital",
      address: "HAL Airport Road, Bangalore",
      distance: "5.2 km", 
      phone: "+91 80 2502 4444",
      emergency: "24/7",
      specialties: ["Emergency", "Cardiology", "Orthopedics"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Emergency Contacts
          </h1>
          <p className="text-muted-foreground">
            Quick access to emergency services and important contacts
          </p>
        </div>

        <div className="grid gap-6">
          {/* Emergency Services */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-destructive">Emergency Services</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {emergencyServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Card key={service.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all cursor-pointer">
                    <CardHeader className="text-center pb-3">
                      <div className={`w-16 h-16 mx-auto rounded-full ${service.color} flex items-center justify-center mb-3`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      <div className="text-3xl font-bold text-destructive">{service.number}</div>
                    </CardHeader>
                    <CardContent className="text-center">
                      <CardDescription className="mb-2">
                        {service.description}
                      </CardDescription>
                      <Badge variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {service.available}
                      </Badge>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Personal Emergency Contacts */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Personal Emergency Contacts</h2>
              <Button className="bg-gradient-primary hover:opacity-90">
                <Plus className="w-4 h-4 mr-2" />
                Add Contact
              </Button>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {personalContacts.map((contact) => (
                <Card key={contact.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{contact.name}</CardTitle>
                    <CardDescription>{contact.relation}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-primary" />
                        <span className="font-mono text-sm">{contact.number}</span>
                      </div>
                      {contact.hospital !== "-" && (
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-sm">{contact.hospital}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm">{contact.available}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1 bg-gradient-primary hover:opacity-90">
                        <Phone className="w-4 h-4 mr-1" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        Edit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Nearby Hospitals */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Nearby Hospitals</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {nearbyHospitals.map((hospital) => (
                <Card key={hospital.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{hospital.name}</CardTitle>
                        <CardDescription className="flex items-center space-x-1 mt-1">
                          <MapPin className="w-4 h-4" />
                          <span>{hospital.address}</span>
                        </CardDescription>
                      </div>
                      <Badge className="bg-gradient-secondary">
                        {hospital.distance}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-primary" />
                        <span className="font-mono text-sm">{hospital.phone}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        {hospital.emergency}
                      </Badge>
                    </div>
                    
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Specialties:</div>
                      <div className="flex flex-wrap gap-1">
                        {hospital.specialties.map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1 bg-gradient-primary hover:opacity-90">
                        <Phone className="w-4 h-4 mr-1" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <MapPin className="w-4 h-4 mr-1" />
                        Directions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Emergency Instructions */}
          <Card className="bg-destructive/10 border-destructive/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-destructive">
                <AlertTriangle className="w-5 h-5" />
                <span>Emergency Instructions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-sm mb-2">In case of medical emergency:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Call 112 or 108 immediately</li>
                    <li>• Stay calm and provide clear location</li>
                    <li>• Don't move severely injured person</li>
                    <li>• Apply basic first aid if trained</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Important information to provide:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Your exact location and landmarks</li>
                    <li>• Nature of emergency</li>
                    <li>• Number of people involved</li>
                    <li>• Your contact number</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}