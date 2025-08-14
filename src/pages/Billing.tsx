import { Navbar } from "@/components/ui/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Download, Receipt, Calendar, AlertCircle, Plus } from "lucide-react";

export default function Billing() {
  const bills = [
    {
      id: "BILL001",
      type: "Consultation",
      doctor: "Dr. Priya Sharma",
      date: "2024-01-20",
      amount: "₹800",
      status: "Paid",
      paymentMethod: "Credit Card",
      invoiceUrl: "#"
    },
    {
      id: "BILL002", 
      type: "Lab Tests",
      facility: "Apollo Diagnostics",
      date: "2024-01-18",
      amount: "₹2,400",
      status: "Paid",
      paymentMethod: "UPI",
      invoiceUrl: "#"
    },
    {
      id: "BILL003",
      type: "Medicines",
      pharmacy: "MedPlus Pharmacy",
      date: "2024-01-15",
      amount: "₹650",
      status: "Pending",
      paymentMethod: "-",
      invoiceUrl: "#"
    },
    {
      id: "BILL004",
      type: "Health Plan",
      plan: "Family Plus Subscription",
      date: "2024-01-01",
      amount: "₹599",
      status: "Paid",
      paymentMethod: "Net Banking",
      invoiceUrl: "#"
    }
  ];

  const paymentMethods = [
    {
      type: "Credit Card",
      details: "**** **** **** 1234",
      expiry: "12/26",
      default: true
    },
    {
      type: "UPI",
      details: "rajesh@okaxis",
      expiry: "-",
      default: false
    },
    {
      type: "Net Banking",
      details: "HDFC Bank",
      expiry: "-", 
      default: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid": return "bg-gradient-secondary";
      case "Pending": return "bg-warning";
      case "Overdue": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  const totalPaid = bills.filter(bill => bill.status === "Paid").reduce((sum, bill) => {
    return sum + parseInt(bill.amount.replace("₹", "").replace(",", ""));
  }, 0);

  const totalPending = bills.filter(bill => bill.status === "Pending").reduce((sum, bill) => {
    return sum + parseInt(bill.amount.replace("₹", "").replace(",", ""));
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Billing & Payments (₹)
          </h1>
          <p className="text-muted-foreground">
            Manage your medical bills and payment methods securely
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Bills Overview */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="bg-gradient-primary text-white border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Total Paid</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{totalPaid.toLocaleString()}</div>
                  <div className="text-white/80 text-sm">This month</div>
                </CardContent>
              </Card>

              <Card className="bg-warning text-white border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Pending</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{totalPending.toLocaleString()}</div>
                  <div className="text-white/80 text-sm">Due soon</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-secondary text-white border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">This Year</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹45,200</div>
                  <div className="text-white/80 text-sm">Total expenses</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Bills */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Recent Bills</h2>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export All
                </Button>
              </div>

              <div className="space-y-4">
                {bills.map((bill) => (
                  <Card key={bill.id} className="bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg bg-gradient-primary/10">
                            <Receipt className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg mb-1">{bill.type}</CardTitle>
                            <CardDescription>
                              {bill.doctor || bill.facility || bill.pharmacy || bill.plan}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-primary mb-1">{bill.amount}</div>
                          <Badge className={getStatusColor(bill.status)}>
                            {bill.status}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{bill.date}</span>
                          </div>
                          {bill.paymentMethod !== "-" && (
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <CreditCard className="w-4 h-4" />
                              <span>{bill.paymentMethod}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            Invoice
                          </Button>
                          {bill.status === "Pending" && (
                            <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                              Pay Now
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Payment Methods */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Payment Methods</CardTitle>
                  <Button variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="flex justify-between items-center p-3 rounded-lg border">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium text-sm">{method.type}</div>
                        <div className="text-xs text-muted-foreground">{method.details}</div>
                      </div>
                    </div>
                    {method.default && (
                      <Badge variant="secondary" className="text-xs">Default</Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-gradient-primary hover:opacity-90">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Pay Pending Bills
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Download Statements
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Receipt className="w-4 h-4 mr-2" />
                  Tax Documents
                </Button>
              </CardContent>
            </Card>

            {/* Payment Security */}
            <Card className="bg-gradient-secondary text-white border-0">
              <CardHeader>
                <CardTitle>Secure Payments</CardTitle>
                <CardDescription className="text-white/80">
                  Your payment information is encrypted and secure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span>256-bit SSL encryption</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span>PCI DSS compliant</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span>Fraud protection</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}