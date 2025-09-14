import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-nutrilock-dark text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-700">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-heading font-bold mb-4">
              Stay Updated with Nutrilock
            </h3>
            <p className="font-body text-gray-300 mb-6">
              Get the latest updates on new products, recipes, and exclusive offers
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 font-body"
              />
              <Button className="bg-nutrilock-orange hover:bg-nutrilock-orange-deep shine-effect glow-button font-body">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-heading font-bold text-nutrilock-orange mb-4">
              Nutrilock
            </h3>
            <p className="font-body text-gray-300 mb-4">
              Premium quality masalas and spices for authentic flavors. Bringing traditional taste to modern kitchens.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="hover:text-nutrilock-orange hover:bg-white/10">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-nutrilock-orange hover:bg-white/10">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-nutrilock-orange hover:bg-white/10">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-nutrilock-orange hover:bg-white/10">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Our Products
                </Link>
              </li>
              <li>
                <Link to="/journey" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Our Journey
                </Link>
              </li>
              <li>
                <Link to="/service" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Service
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Customer Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="#" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="#" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="#" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="#" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="#" className="font-body text-gray-300 hover:text-nutrilock-orange transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-nutrilock-orange flex-shrink-0" />
                <span className="font-body text-gray-300 text-sm">
                  123 Spice Street, Mumbai, India
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-nutrilock-orange flex-shrink-0" />
                <span className="font-body text-gray-300 text-sm">
                  +91 98765 43210
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-nutrilock-orange flex-shrink-0" />
                <span className="font-body text-gray-300 text-sm">
                  hello@nutrilock.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-body text-gray-400 text-sm">
              © 2024 Nutrilock. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-3 md:mt-0">
              <Link to="#" className="font-body text-gray-400 hover:text-nutrilock-orange text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="font-body text-gray-400 hover:text-nutrilock-orange text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="#" className="font-body text-gray-400 hover:text-nutrilock-orange text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;