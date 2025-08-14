import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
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
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Appointments",
    description: "Book and manage your medical appointments with ease",
    href: "/appointments",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: FileText,
    title: "Medical Reports",
    description: "Access and manage your medical reports digitally",
    href: "/medical-report",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Pill,
    title: "Medicine Reminder",
    description: "Never miss your medication with smart reminders",
    href: "/medicine-reminder",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Activity,
    title: "Health Tracker",
    description: "Monitor your vital signs and health metrics",
    href: "/health-tracker",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Family Access",
    description: "Manage healthcare for your entire family",
    href: "/family-access",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Apple,
    title: "Diet Plans",
    description: "Personalized nutrition plans for better health",
    href: "/diet-plans",
    color: "from-green-400 to-blue-500",
  },
  {
    icon: Shield,
    title: "Health Plans",
    description: "Comprehensive health insurance plans",
    href: "/health-plans",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: CreditCard,
    title: "Billing & Payments (₹)",
    description: "Secure payment processing for all medical services",
    href: "/billing",
    color: "from-yellow-500 to-orange-500",
  },
];

export function FeatureCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => 
        prev + itemsPerView >= features.length ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [itemsPerView]);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= features.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, features.length - itemsPerView) : prev - 1
    );
  };

  const visibleFeatures = features.slice(currentIndex, currentIndex + itemsPerView);
  
  // Fill remaining slots if at the end
  if (visibleFeatures.length < itemsPerView && currentIndex + itemsPerView >= features.length) {
    const remaining = itemsPerView - visibleFeatures.length;
    visibleFeatures.push(...features.slice(0, remaining));
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Our Healthcare Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital healthcare solutions designed for Indian families
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out">
              {visibleFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={`${feature.title}-${index}`} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3">
                    <Card className="h-full bg-gradient-card border-0 shadow-card hover:shadow-medical transition-all duration-300 group">
                      <CardHeader className="text-center pb-4">
                        <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                        <CardDescription className="text-sm">
                          {feature.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <Button asChild className="w-full bg-gradient-primary hover:opacity-90 transition-opacity">
                          <Link to={feature.href}>
                            Learn More
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background/80 backdrop-blur-sm border-border/50 hover:bg-accent"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background/80 backdrop-blur-sm border-border/50 hover:bg-accent"
            onClick={nextSlide}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(features.length / itemsPerView) }).map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / itemsPerView) === index
                  ? "bg-primary scale-125"
                  : "bg-muted hover:bg-muted-foreground/50"
              }`}
              onClick={() => setCurrentIndex(index * itemsPerView)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}