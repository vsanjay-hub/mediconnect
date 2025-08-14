import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Shield, Clock, Heart, Users } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-gradient-primary text-white hover:opacity-90">
            <Shield className="w-4 h-4 mr-2" />
            Trusted Healthcare Platform
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight">
            Your Health,
            <br />
            Our Priority
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience seamless healthcare management with MediConnect - India's most trusted 
            digital health platform for families
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8 py-6 rounded-xl shadow-medical">
              <Link to="/appointments" className="flex items-center space-x-2">
                <span>Book Appointment</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 rounded-xl border-2 hover:bg-accent">
              <Link to="/login" className="flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-primary">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">50K+</div>
              <div className="text-sm text-muted-foreground">Patients</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-secondary">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-secondary bg-clip-text text-transparent">500+</div>
              <div className="text-sm text-muted-foreground">Doctors</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-primary">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-secondary">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-secondary bg-clip-text text-transparent">100%</div>
              <div className="text-sm text-muted-foreground">Secure</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-pulse">
        <div className="w-20 h-20 rounded-full bg-gradient-primary opacity-20 blur-xl"></div>
      </div>
      <div className="absolute bottom-40 right-10 animate-pulse delay-1000">
        <div className="w-32 h-32 rounded-full bg-gradient-secondary opacity-20 blur-xl"></div>
      </div>
      <div className="absolute top-1/2 left-1/4 animate-pulse delay-500">
        <div className="w-16 h-16 rounded-full bg-gradient-hero opacity-15 blur-lg"></div>
      </div>
    </section>
  );
}