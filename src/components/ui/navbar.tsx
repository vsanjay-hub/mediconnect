import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Menu,
  ChevronDown,
  Home,
  Calendar,
  FileText,
  Pill,
  Activity,
  Users,
  Apple,
  Shield,
  CreditCard,
  RefreshCw,
  Phone,
  Building2,
  UserCog,
  LogIn,
  LogOut,
  User,
  Stethoscope,
} from "lucide-react";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Appointments", href: "/appointments", icon: Calendar },
  { name: "Medical Report", href: "/medical-report", icon: FileText },
  { name: "Medicine Reminder", href: "/medicine-reminder", icon: Pill },
  { name: "Health Tracker", href: "/health-tracker", icon: Activity },
  { name: "Family Access", href: "/family-access", icon: Users },
];

const moreItems = [
  { name: "Diet Plans", href: "/diet-plans", icon: Apple },
  { name: "Health Plans", href: "/health-plans", icon: Shield },
  { name: "Insurance (₹)", href: "/insurance", icon: Shield },
  { name: "Billing & Payments (₹)", href: "/billing", icon: CreditCard },
  { name: "Prescription Refilling", href: "/prescription-refilling", icon: RefreshCw },
  { name: "Emergency Contacts", href: "/emergency-contacts", icon: Phone },
  { name: "Hospital Info", href: "/hospital-info", icon: Building2 },
  { name: "Admin", href: "/admin", icon: UserCog },
];

function AuthButtons() {
  const { user, signOut } = useAuth();

  if (user) {
    return (
      <>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="hidden sm:inline-flex border-primary/20">
              <User className="h-4 w-4 mr-2" />
              <span className="max-w-32 truncate">{user.email}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={signOut} className="text-red-600">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button onClick={signOut} variant="ghost" size="icon" className="sm:hidden">
          <LogOut className="h-4 w-4" />
        </Button>
      </>
    );
  }

  return (
    <>
      <Button asChild variant="outline" className="hidden sm:inline-flex border-primary/20 text-primary hover:bg-primary/10">
        <Link to="/auth" className="flex items-center space-x-2">
          <span>Sign Up</span>
        </Link>
      </Button>
      <Button asChild className="hidden sm:inline-flex bg-gradient-primary hover:opacity-90">
        <Link to="/auth" className="flex items-center space-x-2">
          <LogIn className="h-4 w-4" />
          <span>Login</span>
        </Link>
      </Button>
    </>
  );
}

function MobileAuthSection() {
  const { user, signOut } = useAuth();

  if (user) {
    return (
      <div className="p-4 border-t">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4" />
            <span className="text-sm font-medium truncate">{user.email}</span>
          </div>
          <Button onClick={signOut} variant="outline" size="sm">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <Button asChild variant="outline" className="border-primary/20 text-primary">
        <Link to="/auth" className="flex items-center justify-center">
          <span>Sign Up</span>
        </Link>
      </Button>
      <Button asChild className="bg-gradient-primary hover:opacity-90">
        <Link to="/auth" className="flex items-center justify-center space-x-2">
          <LogIn className="h-4 w-4" />
          <span>Login</span>
        </Link>
      </Button>
    </div>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
            <Stethoscope className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            MediConnect
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.name}
                variant={isActive(item.href) ? "default" : "ghost"}
                asChild
                className="h-9 px-3"
              >
                <Link to={item.href} className="flex items-center space-x-2">
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{item.name}</span>
                </Link>
              </Button>
            );
          })}

          {/* More Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-9 px-3">
                <span className="text-sm">More</span>
                <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {moreItems.map((item) => {
                const Icon = item.icon;
                return (
                  <DropdownMenuItem key={item.name} asChild>
                    <Link
                      to={item.href}
                      className="flex items-center space-x-2 w-full"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Auth Buttons & Mobile Menu */}
        <div className="flex items-center space-x-2">
          <AuthButtons />

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle className="flex items-center space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
                    <Stethoscope className="h-5 w-5 text-white" />
                  </div>
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    MediConnect
                  </span>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                {/* Mobile Auth Section */}
                <MobileAuthSection />

                {/* Main Navigation */}
                <div className="space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Button
                        key={item.name}
                        variant={isActive(item.href) ? "default" : "ghost"}
                        asChild
                        className="w-full justify-start"
                        onClick={() => setIsOpen(false)}
                      >
                        <Link to={item.href} className="flex items-center space-x-3">
                          <Icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </Link>
                      </Button>
                    );
                  })}
                </div>

                {/* More Items */}
                <div className="border-t pt-4">
                  <h3 className="mb-2 text-sm font-medium text-muted-foreground">More Services</h3>
                  <div className="space-y-2">
                    {moreItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Button
                          key={item.name}
                          variant="ghost"
                          asChild
                          className="w-full justify-start"
                          onClick={() => setIsOpen(false)}
                        >
                          <Link to={item.href} className="flex items-center space-x-3">
                            <Icon className="h-5 w-5" />
                            <span>{item.name}</span>
                          </Link>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}