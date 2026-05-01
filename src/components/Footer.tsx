import { Button } from "@/components/ui/button";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  Smartphone 
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-gradient-primary"></div>
              <h3 className="text-xl font-bold">AgriTech Hub</h3>
            </div>
            <p className="text-background/70 mb-6 leading-relaxed">
              Empowering farmers with cutting-edge technology for sustainable and profitable agriculture.
            </p>
            <div className="flex gap-3">
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <div className="space-y-2">
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                AgriMind AI
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                HydroSmart Control
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                MandiPulse
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                KrishiFin
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                TerraSense Lab
              </a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <div className="space-y-2">
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                Help Center
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                Equipment Marketplace
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                Training Resources
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                Community Forum
              </a>
              <a href="#" className="block text-background/70 hover:text-background transition-colors">
                API Documentation
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-background/70">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <Mail className="h-4 w-4" />
                <span>support@agritechhub.com</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <MapPin className="h-4 w-4" />
                <span>New Delhi, India</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <Smartphone className="h-4 w-4" />
                <span>24/7 Farmer Helpline</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/70 text-sm">
              © 2024 AgriTech Hub. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-background/70 hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-background/70 hover:text-background transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-background/70 hover:text-background transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;