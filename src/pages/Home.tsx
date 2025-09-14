import { ArrowRight, Star, Shield, Truck, Award, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-masalas.jpg";
import garamMasalaImage from "@/assets/garam-masala.jpg";
import turmericImage from "@/assets/turmeric-powder.jpg";
import chiliImage from "@/assets/red-chili-powder.jpg";
import cuminImage from "@/assets/cumin-seeds.jpg";

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Garam Masala Premium",
      price: "₹299",
      image: garamMasalaImage,
      rating: 4.8,
      originalPrice: "₹399",
    },
    {
      id: 2,
      name: "Turmeric Powder",
      price: "₹199",
      image: turmericImage,
      rating: 4.9,
      originalPrice: "₹249",
    },
    {
      id: 3,
      name: "Red Chili Powder",
      price: "₹179",
      image: chiliImage,
      rating: 4.7,
      originalPrice: "₹229",
    },
    {
      id: 4,
      name: "Cumin Seeds",
      price: "₹149",
      image: cuminImage,
      rating: 4.6,
      originalPrice: "₹189",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "100% Pure",
      description: "No artificial colors or preservatives",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Sourced from the finest farms",
    },
    {
      icon: Truck,
      title: "Free Delivery",
      description: "On orders above ₹500",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-cream py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-6 w-6 text-nutrilock-orange animate-float" />
                <span className="text-nutrilock-orange font-body font-medium">Premium Quality Since 1985</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-heading font-bold text-nutrilock-dark mb-6 leading-tight">
                Premium
                <span className="text-nutrilock-orange story-link"> Masalas</span>
                <br />
                for Authentic Taste
              </h1>
              <p className="text-lg font-body text-nutrilock-warm-gray mb-8 leading-relaxed">
                Discover the finest collection of traditional Indian spices and masalas. 
                From aromatic garam masala to pure turmeric, bring authentic flavors to your kitchen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  asChild 
                  className="bg-gradient-orange hover:bg-nutrilock-orange-deep shine-effect glow-button font-body text-lg px-8 py-6 group"
                >
                  <Link to="/products">
                    <Zap className="mr-2 h-5 w-5 group-hover:animate-pulse" />
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  asChild
                  className="border-2 border-nutrilock-orange text-nutrilock-orange hover:bg-nutrilock-orange hover:text-white font-body text-lg px-8 py-6 hover-scale"
                >
                  <Link to="/journey">Learn Our Story</Link>
                </Button>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-1 transition-transform duration-500 hover-scale">
                <img 
                  src={heroImage}
                  alt="Premium Masalas Collection" 
                  className="w-full h-80 object-cover rounded-xl"
                />
              </div>
              <div className="absolute -top-4 -left-4 bg-nutrilock-orange text-white px-4 py-2 rounded-full font-body font-medium animate-pulse-glow">
                100% Natural
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-full shadow-lg animate-float">
                <div className="text-center">
                  <div className="text-2xl font-heading font-bold text-nutrilock-orange">5★</div>
                  <div className="font-body text-xs text-muted-foreground">Rated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 stagger-animation">
            {features.map((feature, index) => (
              <Card key={index} className="text-center product-card border-0 shadow-md group">
                <CardContent className="pt-8 pb-6">
                  <div className="bg-nutrilock-cream rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow transition-all duration-300">
                    <feature.icon className="h-8 w-8 text-nutrilock-orange group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-2 group-hover:text-nutrilock-orange transition-colors">{feature.title}</h3>
                  <p className="font-body text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-nutrilock-dark mb-4">
              Featured Products
            </h2>
            <p className="text-lg font-body text-nutrilock-warm-gray max-w-2xl mx-auto">
              Handpicked selection of our most popular masalas and spices
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-animation">
            {featuredProducts.map((product, index) => (
              <Card key={product.id} className="product-card border-0 shadow-md overflow-hidden group">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-nutrilock-orange text-white px-2 py-1 rounded-full text-xs font-body font-medium animate-pulse-glow">
                    SALE
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-4 relative z-10">
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 transition-all duration-200 hover:scale-125 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} 
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm font-body text-muted-foreground">
                      ({product.rating})
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold mb-2 group-hover:text-nutrilock-orange transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-body font-bold text-nutrilock-orange">
                        {product.price}
                      </span>
                      <span className="text-sm font-body text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-nutrilock-orange hover:bg-nutrilock-orange-deep shine-effect font-body hover-scale group"
                    >
                      <span className="group-hover:hidden">Add</span>
                      <span className="hidden group-hover:inline">Add to Cart</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              asChild 
              variant="outline"
              className="border-2 border-nutrilock-orange text-nutrilock-orange hover:bg-nutrilock-orange hover:text-white font-body text-lg px-8 py-3"
            >
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-nutrilock-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
            Experience the Nutrilock Difference
          </h2>
          <p className="text-lg font-body mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of satisfied customers who trust Nutrilock for their daily cooking needs
          </p>
          <Button 
            asChild
            variant="secondary"
            className="bg-white text-nutrilock-orange hover:bg-gray-100 shine-effect glow-button font-body text-lg px-8 py-6"
          >
            <Link to="/products">
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;