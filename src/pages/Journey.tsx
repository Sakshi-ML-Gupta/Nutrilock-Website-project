import { Leaf, Users, Award, Heart, Target, Clock, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import traditionalImage from "@/assets/traditional-grinding.jpg";
import processingImage from "@/assets/processing-facility.jpg";

const Journey = () => {
  const milestones = [
    {
      year: "1985",
      title: "Humble Beginnings",
      description: "Started as a small family business with a passion for authentic Indian spices",
      icon: Heart,
    },
    {
      year: "1995",
      title: "Quality First",
      description: "Established our first processing unit with focus on maintaining traditional methods",
      icon: Award,
    },
    {
      year: "2005",
      title: "Growing Family",
      description: "Expanded to serve over 1000 families across multiple cities",
      icon: Users,
    },
    {
      year: "2015",
      title: "Organic Revolution",
      description: "Introduced organic product line to promote sustainable farming",
      icon: Leaf,
    },
    {
      year: "2020",
      title: "Digital Expansion",
      description: "Launched online platform to reach customers nationwide",
      icon: Target,
    },
    {
      year: "2024",
      title: "Future Vision",
      description: "Committed to becoming India's most trusted spice brand",
      icon: Clock,
    },
  ];

  const values = [
    {
      title: "Authenticity",
      description: "We preserve traditional recipes and methods passed down through generations",
      image: "/api/placeholder/300/200",
    },
    {
      title: "Quality",
      description: "Every product undergoes rigorous testing to ensure the highest standards",
      image: "/api/placeholder/300/200",
    },
    {
      title: "Sustainability",
      description: "We support organic farming and sustainable practices in our supply chain",
      image: "/api/placeholder/300/200",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-cream py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-nutrilock-dark mb-6">
            Our Journey
          </h1>
          <p className="text-xl font-body text-nutrilock-warm-gray max-w-3xl mx-auto leading-relaxed">
            From a small family kitchen to your dining table, discover the story behind 
            Nutrilock's commitment to bringing authentic Indian flavors to every home.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-nutrilock-dark mb-6">
                A Legacy of <span className="text-nutrilock-orange">Flavor</span>
              </h2>
              <p className="font-body text-nutrilock-warm-gray mb-6 leading-relaxed">
                Our story began in 1985 when our founder, Mrs. Kamala Devi, started grinding 
                spices in her small kitchen in Mumbai. What started as a way to preserve 
                traditional family recipes soon became a mission to share authentic Indian 
                flavors with the world.
              </p>
              <p className="font-body text-nutrilock-warm-gray mb-6 leading-relaxed">
                Today, Nutrilock stands as a testament to the power of passion, quality, 
                and tradition. Every packet of our masala carries with it decades of 
                expertise and a commitment to excellence that has never wavered.
              </p>
              <p className="font-body text-nutrilock-warm-gray leading-relaxed">
                We believe that great food starts with great ingredients, and great 
                ingredients come from great relationships - with our farmers, our customers, 
                and our community.
              </p>
            </div>
            <div className="relative animate-scale-in">
              <img 
                src={traditionalImage}
                alt="Traditional spice grinding" 
                className="w-full h-80 object-cover rounded-2xl shadow-xl hover-scale"
              />
              <div className="absolute -bottom-6 -right-6 bg-nutrilock-orange text-white p-6 rounded-2xl animate-float">
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold flex items-center gap-1">
                    39+
                    <Sparkles className="h-6 w-6 animate-pulse" />
                  </div>
                  <div className="font-body text-sm">Years of Excellence</div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-white p-3 rounded-full shadow-lg animate-pulse-glow">
                <Heart className="h-6 w-6 text-nutrilock-orange" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center text-nutrilock-dark mb-12">
            Our Milestones
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-animation">
            {milestones.map((milestone, index) => (
              <Card key={index} className="product-card border-0 shadow-md group">
                <CardContent className="p-6 text-center">
                  <div className="bg-nutrilock-cream rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow transition-all duration-300">
                    <milestone.icon className="h-8 w-8 text-nutrilock-orange group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-2xl font-heading font-bold text-nutrilock-orange mb-2 group-hover:animate-float">
                    {milestone.year}
                  </div>
                  <h3 className="text-lg font-heading font-semibold mb-3 group-hover:text-nutrilock-orange transition-colors">
                    {milestone.title}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    {milestone.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center text-nutrilock-dark mb-12">
            Our Core Values
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8 stagger-animation">
            {values.map((value, index) => (
              <Card key={index} className="product-card border-0 shadow-md overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img 
                    src={traditionalImage} 
                    alt={value.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-heading font-bold mb-3 text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors">
                    {value.title}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-nutrilock-orange text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-6">
                Our Traditional Process
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="font-body font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-2">Sourcing</h4>
                    <p className="font-body opacity-90">
                      We work directly with farmers to source the finest quality raw materials
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="font-body font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-2">Processing</h4>
                    <p className="font-body opacity-90">
                      Traditional methods combined with modern hygiene standards
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="font-body font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-2">Testing</h4>
                    <p className="font-body opacity-90">
                      Rigorous quality checks ensure every product meets our standards
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="font-body font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-2">Packaging</h4>
                    <p className="font-body opacity-90">
                      Sealed fresh to preserve flavor and aroma until it reaches you
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <img 
                src={processingImage}
                alt="Spice processing facility" 
                className="w-full h-80 object-cover rounded-2xl hover-scale"
              />
              <div className="absolute -top-4 -right-4 bg-white p-3 rounded-full shadow-lg animate-float">
                <Award className="h-6 w-6 text-nutrilock-orange" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Journey;