import { useState } from "react";
import { Search, Filter, Star, Heart, ShoppingCart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import garamMasalaImage from "@/assets/garam-masala.jpg";
import turmericImage from "@/assets/turmeric-powder.jpg";
import chiliImage from "@/assets/red-chili-powder.jpg";
import cuminImage from "@/assets/cumin-seeds.jpg";

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const categories = [
    { value: "all", label: "All Products" },
    { value: "masala", label: "Masala Blends" },
    { value: "whole-spices", label: "Whole Spices" },
    { value: "powder", label: "Powder Spices" },
    { value: "organic", label: "Organic" },
  ];

  const products = [
    {
      id: 1,
      name: "Garam Masala Premium",
      price: "₹299",
      originalPrice: "₹399",
      image: garamMasalaImage,
      rating: 4.8,
      reviews: 124,
      category: "masala",
      badge: "Best Seller",
      description: "Aromatic blend of traditional spices"
    },
    {
      id: 2,
      name: "Turmeric Powder",
      price: "₹199",
      originalPrice: "₹249",
      image: turmericImage,
      rating: 4.9,
      reviews: 89,
      category: "powder",
      badge: "Organic",
      description: "Pure, high-curcumin turmeric"
    },
    {
      id: 3,
      name: "Red Chili Powder",
      price: "₹179",
      originalPrice: "₹229",
      image: chiliImage,
      rating: 4.7,
      reviews: 156,
      category: "powder",
      badge: "Hot Sale",
      description: "Fiery red chilies from Kashmir"
    },
    {
      id: 4,
      name: "Cumin Seeds",
      price: "₹149",
      originalPrice: "₹189",
      image: cuminImage,
      rating: 4.6,
      reviews: 67,
      category: "whole-spices",
      badge: "",
      description: "Premium whole cumin seeds"
    },
    {
      id: 5,
      name: "Coriander Powder",
      price: "₹129",
      originalPrice: "₹169",
      image: garamMasalaImage,
      rating: 4.5,
      reviews: 92,
      category: "powder",
      badge: "",
      description: "Freshly ground coriander"
    },
    {
      id: 6,
      name: "Biryani Masala",
      price: "₹349",
      originalPrice: "₹449",
      image: turmericImage,
      rating: 4.9,
      reviews: 203,
      category: "masala",
      badge: "Premium",
      description: "Special blend for perfect biryani"
    },
    {
      id: 7,
      name: "Black Pepper Whole",
      price: "₹399",
      originalPrice: "₹499",
      image: chiliImage,
      rating: 4.8,
      reviews: 78,
      category: "whole-spices",
      badge: "Organic",
      description: "Premium black pepper corns"
    },
    {
      id: 8,
      name: "Sambar Powder",
      price: "₹259",
      originalPrice: "₹329",
      image: cuminImage,
      rating: 4.6,
      reviews: 145,
      category: "masala",
      badge: "",
      description: "Authentic South Indian sambar masala"
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-nutrilock-dark mb-4">
            Our Products
          </h1>
          <p className="text-lg font-body text-nutrilock-warm-gray">
            Discover our complete range of premium masalas and spices
          </p>
        </div>

        {/* Filters & Search */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 search-focus font-body"
              />
            </div>
          </div>

          {/* Category Filter */}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-animation">
          {products.map((product) => (
            <Card key={product.id} className="product-card border-0 shadow-md overflow-hidden group">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-nutrilock-orange text-white px-2 py-1 rounded-full text-xs font-body font-medium animate-pulse-glow">
                    {product.badge}
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-white/90 hover:bg-white hover:text-nutrilock-orange hover-scale"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-white/90 hover:bg-white hover:text-nutrilock-orange hover-scale"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="p-4">
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-3 w-3 transition-all duration-200 hover:scale-125 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} 
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-xs font-body text-muted-foreground">
                    ({product.reviews} reviews)
                  </span>
                </div>
                
                <h3 className="font-heading font-semibold mb-1 text-sm group-hover:text-nutrilock-orange transition-colors">{product.name}</h3>
                <p className="text-xs font-body text-muted-foreground mb-3">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-body font-bold text-nutrilock-orange">
                      {product.price}
                    </span>
                    <span className="text-sm font-body text-muted-foreground line-through">
                      {product.originalPrice}
                    </span>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-nutrilock-orange hover:bg-nutrilock-orange-deep shine-effect font-body group"
                  size="sm"
                >
                  <ShoppingCart className="mr-2 h-4 w-4 group-hover:animate-pulse" />
                  <span className="group-hover:hidden">Add to Cart</span>
                  <span className="hidden group-hover:inline">Quick Add</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button 
            variant="outline"
            className="border-2 border-nutrilock-orange text-nutrilock-orange hover:bg-nutrilock-orange hover:text-white font-body px-8 py-3"
          >
            Load More Products
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Products;