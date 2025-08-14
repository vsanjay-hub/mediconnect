import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RefreshCw, Pill, Clock, MapPin, ShoppingCart, Plus, Truck } from "lucide-react";

export default function PrescriptionRefilling() {
  const activeRx = [
    {
      id: "RX001",
      medication: "Metformin 500mg",
      dosage: "1 tablet twice daily",
      doctor: "Dr. Priya Sharma",
      prescribedDate: "2024-01-15",
      expiryDate: "2024-07-15",
      refillsLeft: 3,
      lastRefill: "2024-01-20",
      nextRefill: "2024-02-20",
      price: "₹180",
      pharmacy: "Apollo Pharmacy"
    },
    {
      id: "RX002",
      medication: "Lisinopril 10mg", 
      dosage: "1 tablet once daily",
      doctor: "Dr. Rajesh Kumar",
      prescribedDate: "2024-01-10",
      expiryDate: "2024-06-10",
      refillsLeft: 5,
      lastRefill: "2024-01-18",
      nextRefill: "2024-02-18",
      price: "₹250",
      pharmacy: "MedPlus"
    },
    {
      id: "RX003",
      medication: "Vitamin D3 1000 IU",
      dosage: "1 capsule weekly",
      doctor: "Dr. Priya Sharma", 
      prescribedDate: "2024-01-05",
      expiryDate: "2024-12-05",
      refillsLeft: 8,
      lastRefill: "2024-01-15",
      nextRefill: "2024-03-15",
      price: "₹320",
      pharmacy: "Apollo Pharmacy"
    }
  ];

  const orderHistory = [
    {
      id: "ORD001",
      date: "2024-01-20",
      items: ["Metformin 500mg x30", "Vitamin B12 x60"],
      total: "₹430",
      status: "Delivered",
      pharmacy: "Apollo Pharmacy"
    },
    {
      id: "ORD002",
      date: "2024-01-18", 
      items: ["Lisinopril 10mg x30"],
      total: "₹250",
      status: "Delivered",
      pharmacy: "MedPlus"
    }
  ];

  const getRefillUrgency = (nextRefill: string) => {
    const nextDate = new Date(nextRefill);
    const today = new Date();
    const daysLeft = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysLeft <= 3) return { color: "bg-destructive", text: "Urgent" };
    if (daysLeft <= 7) return { color: "bg-warning", text: "Soon" };
    return { color: "bg-gradient-secondary", text: "On Time" };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Prescription Refilling
          </h1>
          <p className="text-muted-foreground">
            Manage your prescription refills and never run out of medication
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Active Prescriptions */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Active Prescriptions</h2>
                <Button className="bg-gradient-primary hover:opacity-90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Prescription
                </Button>
              </div>

              <div className="space-y-4">
                {activeRx.map((rx) => {
                  const urgency = getRefillUrgency(rx.nextRefill);
                  return (
                    <Card key={rx.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                          <div className="flex items-start space-x-3">
                            <div className="p-2 rounded-lg bg-gradient-primary/10">
                              <Pill className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-xl mb-1">{rx.medication}</CardTitle>
                              <CardDescription className="mb-2">
                                {rx.dosage} • Prescribed by {rx.doctor}
                              </CardDescription>
                              <div className="flex items-center space-x-2">
                                <Badge className={urgency.color}>
                                  <Clock className="w-3 h-3 mr-1" />
                                  {urgency.text}
                                </Badge>
                                <Badge variant="outline">
                                  {rx.refillsLeft} refills left
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-primary">{rx.price}</div>
                            <div className="text-sm text-muted-foreground">per refill</div>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Next Refill Due:</span>
                            <div className="font-medium">{rx.nextRefill}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Preferred Pharmacy:</span>
                            <div className="font-medium flex items-center">
                              <MapPin className="w-4 h-4 mr-1 text-primary" />
                              {rx.pharmacy}
                            </div>
                          </div>
                        </div>

                        <Separator />

                        <div className="flex justify-between items-center">
                          <div className="text-sm text-muted-foreground">
                            Expires: {rx.expiryDate}
                          </div>
                          <div className="space-x-2">
                            <Button variant="outline" size="sm">
                              <RefreshCw className="w-4 h-4 mr-1" />
                              Auto-Refill
                            </Button>
                            <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                              <ShoppingCart className="w-4 h-4 mr-1" />
                              Order Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Order History */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Recent Orders</h2>
              <div className="space-y-4">
                {orderHistory.map((order) => (
                  <Card key={order.id} className="bg-gradient-card border-0 shadow-card">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                          <CardDescription>
                            {order.date} • {order.pharmacy}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-gradient-secondary mb-2">{order.status}</Badge>
                          <div className="text-lg font-bold text-primary">{order.total}</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1 text-sm">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Quick Refill */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Quick Refill</CardTitle>
                <CardDescription>
                  Upload prescription or scan QR code
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-gradient-primary hover:opacity-90">
                  Upload Prescription
                </Button>
                <Button variant="outline" className="w-full">
                  Scan QR Code
                </Button>
                <div className="text-xs text-muted-foreground text-center">
                  Supported formats: PDF, JPG, PNG
                </div>
              </CardContent>
            </Card>

            {/* Delivery Options */}
            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Free Home Delivery</CardTitle>
                <CardDescription className="text-white/80">
                  Get your medicines delivered to your doorstep
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Truck className="w-5 h-5" />
                  <span className="text-sm">Free delivery above ₹500</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm">Same day delivery available</span>
                </div>
                <Button variant="secondary" className="w-full">
                  Set Delivery Address
                </Button>
              </CardContent>
            </Card>

            {/* Auto-Refill Settings */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Auto-Refill Settings</CardTitle>
                <CardDescription>
                  Never run out of important medications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Enable Auto-Refill</span>
                    <input type="checkbox" className="rounded" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">SMS Notifications</span>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">WhatsApp Alerts</span>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Refill reminders will be sent 3 days before you run out
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}