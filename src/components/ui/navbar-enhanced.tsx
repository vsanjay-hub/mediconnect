import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth-enhanced";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
  Settings,
  IdCard,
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
  const { user, profile, signOut } = useAuth();

  if (user && profile) {
    const initials = profile.full_name
      ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase()
      : 'U';

    return (
      <>
        {/* Patient ID Badge - Always visible when logged in */}
        <div className="hidden sm:flex items-center">
          <Badge variant="secondary" className="mr-3 bg-primary/10 text-primary border-primary/20">
            <IdCard className="w-3 h-3 mr-1" />
            ID: {profile.patient_id || 'Pending'}
          </Badge>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="hidden sm:inline-flex border-primary/20 gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start">
                <span className="max-w-32 truncate text-sm font-medium">
                  {profile.full_name || 'User'}
                </span>
                <span className="text-xs text-muted-foreground">
                  {profile.patient_id ? `ID: ${profile.patient_id}` : 'Setting up...'}
                </span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{profile.full_name || 'User'}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
                {profile.phone && (
                  <p className="text-xs text-muted-foreground">{profile.phone}</p>
                )}
                {profile.patient_id && (
                  <Badge variant="outline" className="w-fit text-xs">
                    Patient ID: {profile.patient_id}
                  </Badge>
                )}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile" className="cursor-pointer">
                <Settings className="h-4 w-4 mr-2" />
                Profile Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut} className="text-red-600">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Mobile user button */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="sm:hidden">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{profile.full_name || 'User'}</p>
                {profile.patient_id && (
                  <Badge variant="outline" className="w-fit text-xs">
                    Patient ID: {profile.patient_id}
                  </Badge>
                )}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile" className="cursor-pointer">
                <Settings className="h-4 w-4 mr-2" />
                Profile Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut} className="text-red-600">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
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
      <Button asChild variant="ghost" size="icon" className="sm:hidden">
        <Link to="/auth">
          <LogIn className="h-4 w-4" />
        </Link>
      </Button>
    </>
  );
}

function NavLink({ item, isActive }: { item: any; isActive: boolean }) {
  return (
    <Link
      to={item.href}
      className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      }`}
    >
      <item.icon className="h-4 w-4" />
      <span>{item.name}</span>
    </Link>
  );
}

export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <Stethoscope className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg bg-gradient-primary bg-clip-text text-transparent">
            Swasthya Connect Care
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              item={item}
              isActive={location.pathname === item.href}
            />
          ))}
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-1">
                <span>More</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {moreItems.map((item) => (
                <DropdownMenuItem key={item.name} asChild>
                  <Link to={item.href} className="flex items-center space-x-2">
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-2">
          <AuthButtons />
          
          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <div className="flex items-center space-x-2">
                    <Stethoscope className="h-5 w-5 text-primary" />
                    <span className="bg-gradient-primary bg-clip-text text-transparent">
                      Swasthya Connect Care
                    </span>
                  </div>
                </SheetTitle>
              </SheetHeader>
              
              <div className="mt-6 space-y-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.name}
                    item={item}
                    isActive={location.pathname === item.href}
                  />
                ))}
                
                <div className="border-t pt-4 mt-4">
                  <p className="text-sm font-medium text-muted-foreground mb-2">More Services</p>
                  {moreItems.map((item) => (
                    <NavLink
                      key={item.name}
                      item={item}
                      isActive={location.pathname === item.href}
                    />
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
