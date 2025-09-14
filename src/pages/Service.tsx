import { Truck, Shield, Clock, Phone, RefreshCw, Award, PackageCheck, Headphones, Zap, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import packagingImage from "@/assets/premium-packaging.jpg";

const Service = () => {
  const services = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free delivery on orders above ₹500",
      details: "Pan-India delivery within 3-7 business days"
    },
    {
      icon: Shield,
      title: "Quality Guarantee",
      description: "100% satisfaction or money back",
      details: "30-day quality assurance on all products"
    },
    {
      icon: Clock,
      title: "Express Delivery",
      description: "Same day delivery in major cities",
      details: "Order before 2 PM for same day delivery"
    },
    {
      icon: RefreshCw,
      title: "Easy Returns",
      description: "Hassle-free return policy",
      details: "Simple online return process within 15 days"
    },
    {
      icon: PackageCheck,
      title: "Secure Packaging",
      description: "Airtight packaging to preserve freshness",
      details: "Moisture-proof and tamper-evident packaging"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer assistance",
      details: "Call, chat, or email - we're always here"
    }
  ];

  const deliveryZones = [
    {
      zone: "Metro Cities",
      time: "1-2 Days",
      cities: "Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata",
      price: "Free above ₹500"
    },
    {
      zone: "Tier 1 Cities",
      time: "2-3 Days",
      cities: "Pune, Ahmedabad, Jaipur, Lucknow, Kochi, Bhopal",
      price: "Free above ₹500"
    },
    {
      zone: "Tier 2 Cities",
      time: "3-5 Days",
      cities: "Indore, Nagpur, Chandigarh, Mysore, Coimbatore",
      price: "Free above ₹750"
    },
    {
      zone: "Remote Areas",
      time: "5-7 Days",
      cities: "Other cities and rural areas",
      price: "Free above ₹1000"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-cream py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-nutrilock-dark mb-6">
            Our Services
          </h1>
          <p className="text-xl font-body text-nutrilock-warm-gray max-w-3xl mx-auto leading-relaxed">
            We're committed to providing exceptional service at every step of your journey with Nutrilock. 
            From order to delivery, we ensure a seamless experience.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center text-nutrilock-dark mb-12">
            Why Choose Nutrilock?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-animation">
            {services.map((service, index) => (
              <Card key={index} className="product-card border-0 shadow-md text-center group">
                <CardContent className="p-6">
                  <div className="bg-nutrilock-cream rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow transition-all duration-300">
                    <service.icon className="h-8 w-8 text-nutrilock-orange group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-3 text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-body text-nutrilock-warm-gray mb-2">
                    {service.description}
                  </p>
                  <p className="font-body text-sm text-muted-foreground">
                    {service.details}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Information */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center text-nutrilock-dark mb-12">
            Delivery Information
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8 stagger-animation">
            {deliveryZones.map((zone, index) => (
              <Card key={index} className="border-0 shadow-md product-card group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-heading font-semibold text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors">
                      {zone.zone}
                    </h3>
                    <span className="bg-nutrilock-orange text-white px-3 py-1 rounded-full text-sm font-body font-medium group-hover:animate-pulse-glow">
                      <Zap className="inline h-3 w-3 mr-1" />
                      {zone.time}
                    </span>
                  </div>
                  <p className="font-body text-muted-foreground mb-3">
                    {zone.cities}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-nutrilock-warm-gray">
                      Shipping Cost:
                    </span>
                    <span className="font-body font-medium text-nutrilock-orange group-hover:animate-float">
                      {zone.price}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Quality */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-nutrilock-dark mb-6">
                Premium <span className="text-nutrilock-orange">Packaging</span>
              </h2>
              <p className="font-body text-nutrilock-warm-gray mb-6 leading-relaxed">
                Our innovative packaging technology ensures that your spices retain their 
                freshness, aroma, and potency from our facility to your kitchen.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-nutrilock-orange rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="h-3 w-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-1">Airtight Sealing</h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Advanced sealing technology prevents moisture and air exposure
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-nutrilock-orange rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                    <Shield className="h-3 w-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-1">Tamper Evident</h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Security seals ensure product integrity during transit
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-nutrilock-orange rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                    <PackageCheck className="h-3 w-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-1">Food Grade Material</h4>
                    <p className="font-body text-sm text-muted-foreground">
                      Safe, non-toxic packaging materials certified for food contact
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-scale-in">
              <img 
                src={packagingImage}
                alt="Premium packaging" 
                className="w-full h-80 object-cover rounded-2xl shadow-xl hover-scale"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg animate-float">
                <div className="text-center">
                  <div className="text-2xl font-heading font-bold text-nutrilock-orange flex items-center gap-1">
                    100%
                    <Shield className="h-5 w-5 animate-pulse" />
                  </div>
                  <div className="font-body text-xs text-muted-foreground">Fresh Guarantee</div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-nutrilock-orange p-3 rounded-full animate-pulse-glow">
                <Award className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Support */}
      <section className="py-20 bg-nutrilock-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-6">
            Need Help? We're Here for You
          </h2>
          <p className="text-lg font-body mb-8 max-w-2xl mx-auto opacity-90">
            Our dedicated customer support team is available 24/7 to assist you with 
            any questions or concerns about your order.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8 stagger-animation">
            <Card className="bg-white/10 border-white/20 text-white hover-scale group">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 mx-auto mb-3 group-hover:animate-pulse" />
                <h3 className="font-heading font-semibold mb-2">Call Us</h3>
                <p className="font-body text-sm opacity-90">+91 98765 43210</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 text-white hover-scale group">
              <CardContent className="p-6 text-center">
                <Headphones className="h-8 w-8 mx-auto mb-3 group-hover:animate-pulse" />
                <h3 className="font-heading font-semibold mb-2">Live Chat</h3>
                <p className="font-body text-sm opacity-90">Available on website</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 text-white hover-scale group">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 mx-auto mb-3 group-hover:animate-pulse" />
                <h3 className="font-heading font-semibold mb-2">Email</h3>
                <p className="font-body text-sm opacity-90">support@nutrilock.com</p>
              </CardContent>
            </Card>
          </div>
          
          <Button 
            variant="secondary"
            className="bg-white text-nutrilock-orange hover:bg-gray-100 shine-effect glow-button font-body text-lg px-8 py-3"
          >
            Contact Support
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Service;