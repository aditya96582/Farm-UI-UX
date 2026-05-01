import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Tractor, 
  Wrench, 
  Sprout, 
  Users, 
  MapPin, 
  Clock,
  Star,
  ArrowRight
} from "lucide-react";

// Import equipment images
import heavyMachineryImage from "@/assets/heavy-machinery.jpg";
import farmToolsImage from "@/assets/farm-tools.jpg";
import seedsMaterialsImage from "@/assets/seeds-materials.jpg";
import johnDeereTractorImage from "@/assets/john-deere-tractor.jpg";
import rotaryTillerImage from "@/assets/rotary-tiller.jpg";
import wheatSeedsImage from "@/assets/wheat-seeds.jpg";

const equipmentCategories = [
  {
    name: "Heavy Machinery",
    icon: Tractor,
    items: ["Tractors", "Harvesters", "Tillers", "Plows"],
    color: "text-primary",
    image: heavyMachineryImage
  },
  {
    name: "Farm Tools",
    icon: Wrench,
    items: ["Rotators", "Cultivators", "Sprayers", "Weeders"],
    color: "text-accent",
    image: farmToolsImage
  },
  {
    name: "Seeds & Materials",
    icon: Sprout,
    items: ["Crop Seeds", "Fertilizers", "Pesticides", "Organic Matter"],
    color: "text-success",
    image: seedsMaterialsImage
  }
];

const recentListings = [
  {
    id: 1,
    title: "John Deere 5050D Tractor",
    owner: "Ramesh Kumar",
    location: "Ludhiana, Punjab",
    price: "₹800/day",
    rating: 4.8,
    image: johnDeereTractorImage,
    category: "Heavy Machinery",
    availability: "Available"
  },
  {
    id: 2,
    title: "Rotary Tiller - 7ft",
    owner: "Suresh Patel",
    location: "Vadodara, Gujarat",
    price: "₹300/day",
    rating: 4.6,
    image: rotaryTillerImage,
    category: "Farm Tools",
    availability: "Available"
  },
  {
    id: 3,
    title: "Wheat Seeds - HD2967",
    owner: "Farmers Collective",
    location: "Meerut, UP",
    price: "₹25/kg",
    rating: 4.9,
    image: wheatSeedsImage,
    category: "Seeds",
    availability: "In Stock"
  }
];

const EquipmentMarketplace = () => {
  return (
    <section id="marketplace" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Equipment & Resource Marketplace
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Share, rent, and exchange farming equipment and resources with your community
          </p>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {equipmentCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.name} className="text-center hover:shadow-medium transition-all duration-300 overflow-hidden">
                <div className="relative h-48">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <div className="flex justify-center mb-2">
                      <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm">
                        <IconComponent className={`h-6 w-6 text-white`} />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-2 mb-4">
                    {category.items.map((item) => (
                      <Badge key={item} variant="secondary" className="mr-1 mb-1 text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full">
                    Browse {category.name}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Listings */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-foreground">Recent Listings</h3>
            <Button variant="outline">
              View All Listings
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentListings.map((listing) => (
              <Card key={listing.id} className="hover:shadow-medium transition-all duration-300 overflow-hidden">
                <div className="relative h-40">
                  <img 
                    src={listing.image} 
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="text-xs bg-white/90">
                      {listing.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{listing.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {listing.owner}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {listing.location}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-warning fill-current" />
                        <span className="text-sm font-medium">{listing.rating}</span>
                      </div>
                      <div className="text-lg font-bold text-primary">{listing.price}</div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-success" />
                      <span className="text-sm text-success">{listing.availability}</span>
                    </div>
                    
                    <Button className="w-full">
                      Contact Owner
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-primary text-white">
            <CardContent className="py-12">
              <h3 className="text-2xl font-bold mb-4">
                Join the Farming Community
              </h3>
              <p className="text-white/90 mb-6 max-w-md mx-auto">
                List your equipment, find what you need, and build connections with fellow farmers
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg">
                  List Your Equipment
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Browse Marketplace
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EquipmentMarketplace;