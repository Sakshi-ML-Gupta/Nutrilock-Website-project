import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Store",
      details: ["123 Spice Street, Khari Baoli", "Delhi - 110006, India"],
      action: "Get Directions"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 11 2345 6789"],
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["hello@nutrilock.com", "support@nutrilock.com"],
      action: "Send Email"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sunday: 10:00 AM - 5:00 PM"],
      action: "View Schedule"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-cream py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-nutrilock-dark mb-6">
            Contact Us
          </h1>
          <p className="text-xl font-body text-nutrilock-warm-gray max-w-3xl mx-auto leading-relaxed">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 stagger-animation">
            {contactInfo.map((info, index) => (
              <Card key={index} className="product-card border-0 shadow-md text-center group">
                <CardContent className="p-6">
                  <div className="bg-nutrilock-cream rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow transition-all duration-300">
                    <info.icon className="h-8 w-8 text-nutrilock-orange group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold mb-3 text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="font-body text-muted-foreground text-sm mb-1">
                      {detail}
                    </p>
                  ))}
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="mt-3 border-nutrilock-orange text-nutrilock-orange hover:bg-nutrilock-orange hover:text-white font-body hover-scale"
                  >
                    {info.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-heading font-bold text-nutrilock-dark mb-6">
                Send Us a Message
              </h2>
              <p className="font-body text-nutrilock-warm-gray mb-8">
                Have a question about our products or services? We're here to help!
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="font-body font-medium">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="mt-2 search-focus font-body"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="font-body font-medium">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="mt-2 search-focus font-body"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="font-body font-medium">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-2 search-focus font-body"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject" className="font-body font-medium">Subject *</Label>
                    <Select onValueChange={(value) => setFormData({...formData, subject: value})}>
                      <SelectTrigger className="mt-2 search-focus">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="product">Product Question</SelectItem>
                        <SelectItem value="order">Order Support</SelectItem>
                        <SelectItem value="wholesale">Wholesale Inquiry</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="message" className="font-body font-medium">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="mt-2 search-focus font-body min-h-[120px]"
                    placeholder="Tell us how we can help you..."
                  />
                </div>
                
                <Button 
                  type="submit"
                  className="w-full bg-nutrilock-orange hover:bg-nutrilock-orange-deep shine-effect glow-button font-body text-lg py-6"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>

            {/* Map & Store Info */}
            <div>
              <h3 className="text-2xl font-heading font-bold text-nutrilock-dark mb-6">
                Visit Our Store
              </h3>
              
              {/* Map Placeholder */}
              <div className="bg-gradient-subtle rounded-2xl h-64 mb-6 flex items-center justify-center hover-scale group">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-nutrilock-orange mx-auto mb-2 group-hover:animate-pulse" />
                  <p className="font-body text-muted-foreground">Interactive Map</p>
                  <p className="font-body text-sm text-muted-foreground">Google Maps integration</p>
                </div>
              </div>
              
              {/* Store Information */}
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-nutrilock-dark">
                    Nutrilock Flagship Store
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-nutrilock-orange flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-body text-muted-foreground">
                          123 Spice Street, Khari Baoli<br />
                          Delhi - 110006, India
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-nutrilock-orange flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-body text-muted-foreground">
                          Monday - Saturday: 9:00 AM - 7:00 PM<br />
                          Sunday: 10:00 AM - 5:00 PM
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Phone className="h-5 w-5 text-nutrilock-orange flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-body text-muted-foreground">
                          +91 98765 43210
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full mt-6 bg-nutrilock-orange hover:bg-nutrilock-orange-deep shine-effect font-body"
                  >
                    Get Directions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center text-nutrilock-dark mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto stagger-animation">
            <div className="group">
              <h4 className="text-lg font-heading font-semibold mb-2 text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors story-link">
                What are your shipping charges?
              </h4>
              <p className="font-body text-muted-foreground mb-6">
                We offer free shipping on orders above ₹500. For orders below ₹500, 
                shipping charges vary by location and are calculated at checkout.
              </p>
            </div>
            
            <div className="group">
              <h4 className="text-lg font-heading font-semibold mb-2 text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors story-link">
                How do I track my order?
              </h4>
              <p className="font-body text-muted-foreground mb-6">
                Once your order is shipped, you'll receive a tracking number via email and SMS. 
                You can track your order status on our website or call our support team.
              </p>
            </div>
            
            <div className="group">
              <h4 className="text-lg font-heading font-semibold mb-2 text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors story-link">
                Do you offer bulk/wholesale pricing?
              </h4>
              <p className="font-body text-muted-foreground mb-6">
                Yes, we offer special pricing for bulk orders and wholesale customers. 
                Please contact our sales team for detailed pricing and terms.
              </p>
            </div>
            
            <div className="group">
              <h4 className="text-lg font-heading font-semibold mb-2 text-nutrilock-dark group-hover:text-nutrilock-orange transition-colors story-link">
                What is your return policy?
              </h4>
              <p className="font-body text-muted-foreground mb-6">
                We offer a 15-day return policy for unopened products. If you're not 
                satisfied with your purchase, contact us for a full refund or exchange.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;