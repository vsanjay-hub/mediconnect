import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Bed, 
  Users, 
  Car, 
  Wifi, 
  Coffee,
  Shield,
  Heart,
  Search,
  Filter
} from "lucide-react";

export default function HospitalInfo() {
  const hospitals = [
    {
      id: "HSP001",
      name: "Apollo Hospital Bannerghatta",
      type: "Multi-Specialty",
      rating: 4.8,
      reviews: 2456,
      distance: "2.3 km",
      address: "154/11, Bannerghatta Road, Opposite IIM-B, Bangalore",
      phone: "+91 80 2626 2626",
      emergency: "24/7",
      beds: 550,
      doctors: 200,
      established: "1983",
      specialties: ["Cardiology", "Neurology", "Oncology", "Orthopedics", "Emergency"],
      facilities: ["ICU", "Emergency", "Pharmacy", "Lab", "Parking", "Cafeteria", "WiFi"],
      insurance: ["CGHS", "ECHS", "ESI", "Mediclaim", "Cashless"],
      priceRange: "₹₹₹"
    },
    {
      id: "HSP002", 
      name: "Fortis Hospital Cunningham Road",
      type: "Multi-Specialty",
      rating: 4.6,
      reviews: 1834,
      distance: "3.8 km",
      address: "14, Cunningham Road, Bangalore",
      phone: "+91 80 6621 4444",
      emergency: "24/7",
      beds: 400,
      doctors: 150,
      established: "2006",
      specialties: ["Emergency", "Trauma", "Neurology", "Cardiology", "Gastroenterology"],
      facilities: ["ICU", "Emergency", "Pharmacy", "Lab", "Parking", "Cafeteria"],
      insurance: ["CGHS", "Mediclaim", "Cashless", "TPA"],
      priceRange: "₹₹₹"
    },
    {
      id: "HSP003",
      name: "Manipal Hospital HAL",
      type: "Multi-Specialty", 
      rating: 4.7,
      reviews: 1567,
      distance: "5.2 km",
      address: "98, HAL Airport Road, Bangalore",
      phone: "+91 80 2502 4444",
      emergency: "24/7",
      beds: 650,
      doctors: 250,
      established: "1991",
      specialties: ["Emergency", "Cardiology", "Orthopedics", "Neurosurgery", "Pediatrics"],
      facilities: ["ICU", "NICU", "Emergency", "Pharmacy", "Lab", "Parking", "WiFi"],
      insurance: ["CGHS", "ECHS", "ESI", "Mediclaim", "Cashless"],
      priceRange: "₹₹₹"
    },
    {
      id: "HSP004",
      name: "Narayana Health City",
      type: "Multi-Specialty",
      rating: 4.5,
      reviews: 3421,
      distance: "12.1 km",
      address: "258/A, Bommasandra Industrial Area, Bangalore",
      phone: "+91 80 7122 7122",
      emergency: "24/7",
      beds: 1400,
      doctors: 400,
      established: "2001",
      specialties: ["Cardiac Sciences", "Neurosciences", "Oncology", "Transplant", "Emergency"],
      facilities: ["ICU", "NICU", "Emergency", "Pharmacy", "Lab", "Parking", "Cafeteria", "WiFi"],
      insurance: ["CGHS", "ECHS", "ESI", "Mediclaim", "Cashless", "Ayushman Bharat"],
      priceRange: "₹₹"
    }
  ];

  const getFacilityIcon = (facility: string) => {
    switch (facility) {
      case "Parking": return Car;
      case "WiFi": return Wifi;
      case "Cafeteria": return Coffee;
      case "Emergency": return Heart;
      default: return Shield;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Hospital Information
          </h1>
          <p className="text-muted-foreground">
            Find detailed information about hospitals and healthcare facilities near you
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search hospitals, specialties, or locations..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background"
            />
          </div>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </Button>
        </div>

        {/* Hospital Listings */}
        <div className="space-y-6">
          {hospitals.map((hospital) => (
            <Card key={hospital.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <CardTitle className="text-2xl">{hospital.name}</CardTitle>
                      <Badge variant="outline">{hospital.type}</Badge>
                      <Badge className="bg-gradient-secondary">{hospital.priceRange}</Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{hospital.rating}</span>
                        <span>({hospital.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{hospital.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>Emergency {hospital.emergency}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1 text-sm">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{hospital.address}</span>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-2">
                    <Button className="bg-gradient-primary hover:opacity-90">
                      <Phone className="w-4 h-4 mr-1" />
                      Call Now
                    </Button>
                    <div className="text-xs text-muted-foreground">
                      {hospital.phone}
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="specialties">Specialties</TabsTrigger>
                    <TabsTrigger value="facilities">Facilities</TabsTrigger>
                    <TabsTrigger value="insurance">Insurance</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview" className="mt-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-3 rounded-lg bg-muted/30">
                        <Bed className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="font-semibold">{hospital.beds}</div>
                        <div className="text-xs text-muted-foreground">Total Beds</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/30">
                        <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="font-semibold">{hospital.doctors}+</div>
                        <div className="text-xs text-muted-foreground">Doctors</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/30">
                        <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="font-semibold">{hospital.established}</div>
                        <div className="text-xs text-muted-foreground">Established</div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="specialties" className="mt-4">
                    <div className="flex flex-wrap gap-2">
                      {hospital.specialties.map((specialty, index) => (
                        <Badge key={index} variant="outline" className="text-sm">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="facilities" className="mt-4">
                    <div className="grid gap-2 md:grid-cols-3">
                      {hospital.facilities.map((facility, index) => {
                        const Icon = getFacilityIcon(facility);
                        return (
                          <div key={index} className="flex items-center space-x-2 p-2 rounded-lg bg-muted/20">
                            <Icon className="w-4 h-4 text-primary" />
                            <span className="text-sm">{facility}</span>
                          </div>
                        );
                      })}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="insurance" className="mt-4">
                    <div className="flex flex-wrap gap-2">
                      {hospital.insurance.map((insurance, index) => (
                        <Badge key={index} variant="secondary" className="text-sm">
                          {insurance}
                        </Badge>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="flex space-x-2 mt-4 pt-4 border-t">
                  <Button variant="outline" className="flex-1">
                    <MapPin className="w-4 h-4 mr-1" />
                    Directions
                  </Button>
                  <Button variant="outline" className="flex-1">
                    View Details
                  </Button>
                  <Button className="flex-1 bg-gradient-secondary hover:opacity-90">
                    Book Appointment
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Emergency Banner */}
        <Card className="mt-12 bg-destructive/10 border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-destructive">
              <Heart className="w-5 h-5" />
              <span>Emergency? Need immediate help?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="text-sm text-muted-foreground">
                For medical emergencies, call 108 for free ambulance service or 112 for all emergency services
              </div>
              <div className="flex space-x-2">
                <Button variant="destructive">
                  <Phone className="w-4 h-4 mr-1" />
                  Call 108
                </Button>
                <Button variant="outline">
                  <Phone className="w-4 h-4 mr-1" />
                  Call 112
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}