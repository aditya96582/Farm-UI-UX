import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Droplets, 
  TrendingUp, 
  CreditCard, 
  Microscope
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

// Import service images
import agrimindImage from "@/assets/agrimind-ai.jpg";
import hydrosmartImage from "@/assets/hydrosmart-control.jpg";
import mandipulseImage from "@/assets/mandipulse-trading.jpg";
import krishifinImage from "@/assets/krishifin-credit.jpg";
import terrasenseImage from "@/assets/terrasense-lab.jpg";

const services = [
  {
    id: "agrimind",
    title: "agrimindAI",
    subtitle: "agrimindSubtitle",
    icon: Brain,
    image: agrimindImage,
    gradient: "bg-gradient-primary",
    path: "/services/agrimind"
  },
  {
    id: "hydrosmart",
    title: "hydroSmart",
    subtitle: "hydroSubtitle",
    icon: Droplets,
    image: hydrosmartImage,
    gradient: "bg-gradient-sky",
    path: "/services/hydrosmart"
  },
  {
    id: "mandipulse",
    title: "mandiPulse",
    subtitle: "mandiSubtitle",
    icon: TrendingUp,
    image: mandipulseImage,
    gradient: "bg-gradient-earth",
    path: "/services/mandipulse"
  },
  {
    id: "krishifin",
    title: "krishiFin",
    subtitle: "krishiSubtitle",
    icon: CreditCard,
    image: krishifinImage,
    gradient: "bg-gradient-primary",
    path: "/services/krishifin"
  },
  {
    id: "terrasense",
    title: "terraSense",
    subtitle: "terraSubtitle",
    icon: Microscope,
    image: terrasenseImage,
    gradient: "bg-gradient-earth",
    path: "/services/terrasense"
  }
];

const ServicesGrid = () => {
  const { t } = useLanguage();
  
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            {t('servicesTitle')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('servicesSubtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.id} className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="relative">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg ${service.gradient}`}>
                        <IconComponent className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{t(service.title as any)}</h3>
                        <p className="text-sm text-white/80">{t(service.subtitle as any)}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <Link to={service.path}>
                    <Button className="w-full group-hover:bg-primary-glow transition-colors">
                      {t('launch')} {t(service.title as any)}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;