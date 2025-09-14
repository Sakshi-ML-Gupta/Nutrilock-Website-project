import { useState } from "react";
import { Minus, Plus, X, ShoppingBag, ArrowRight, Shield, Truck, Heart, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import garamMasalaImage from "@/assets/garam-masala.jpg";
import turmericImage from "@/assets/turmeric-powder.jpg";
import chiliImage from "@/assets/red-chili-powder.jpg";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Garam Masala Premium",
      price: 299,
      originalPrice: 399,
      image: garamMasalaImage,
      quantity: 2,
      inStock: true,
    },
    {
      id: 2,
      name: "Turmeric Powder",
      price: 199,
      originalPrice: 249,
      image: turmericImage,
      quantity: 1,
      inStock: true,
    },
    {
      id: 3,
      name: "Red Chili Powder",
      price: 179,
      originalPrice: 229,
      image: chiliImage,
      quantity: 3,
      inStock: false,
    },
  ]);

  const [promoCode, setPromoCode] = useState("");

  const updateQuantity = (id: number, change: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0);
  const savings = originalTotal - subtotal;
  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-nutrilock-dark mb-2">
            Shopping Cart
          </h1>
          <p className="font-body text-nutrilock-warm-gray">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="text-center py-16 animate-fade-in">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6 animate-float" />
            <h2 className="text-2xl font-heading font-bold text-nutrilock-dark mb-4">
              Your cart is empty
            </h2>
            <p className="font-body text-muted-foreground mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Button 
              className="bg-nutrilock-orange hover:bg-nutrilock-orange-deep shine-effect glow-button font-body text-lg px-8 py-3 hover-scale"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-md product-card">
                <CardContent className="p-0">
                  {cartItems.map((item, index) => (
                    <div key={item.id} className="group">
                      <div className="p-6">
                        <div className="flex items-center space-x-4">
                          {/* Product Image */}
                          <div className="relative">
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                            />
                            {!item.inStock && (
                              <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                                <span className="text-white text-xs font-bold">Out of Stock</span>
                              </div>
                            )}
                          </div>
                          
                          {/* Product Info */}
                          <div className="flex-1">
                            <h3 className="font-heading font-semibold text-lg mb-1 group-hover:text-nutrilock-orange transition-colors">
                              {item.name}
                            </h3>
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-lg font-body font-bold text-nutrilock-orange">
                                ₹{item.price}
                              </span>
                              <span className="text-sm font-body text-muted-foreground line-through">
                                ₹{item.originalPrice}
                              </span>
                            </div>
                            {!item.inStock && (
                              <p className="text-sm font-body text-red-500 animate-pulse">Out of stock</p>
                            )}
                          </div>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="h-8 w-8 hover-scale"
                              disabled={!item.inStock}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="font-body font-medium w-8 text-center">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="h-8 w-8 hover-scale"
                              disabled={!item.inStock}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          {/* Action Buttons */}
                          <div className="flex flex-col gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-muted-foreground hover:text-nutrilock-orange hover-scale"
                            >
                              <Heart className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItem(item.id)}
                              className="text-muted-foreground hover:text-red-500 hover-scale"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      {index < cartItems.length - 1 && <Separator />}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Promo Code */}
              <Card className="border-0 shadow-md mt-6">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold mb-4">Have a promo code?</h3>
                  <div className="flex space-x-3">
                    <Input
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="search-focus font-body"
                    />
                    <Button 
                      variant="outline"
                      className="border-nutrilock-orange text-nutrilock-orange hover:bg-nutrilock-orange hover:text-white font-body"
                    >
                      Apply
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-md sticky top-4">
                <CardContent className="p-6">
                  <h3 className="text-xl font-heading font-bold mb-6">Order Summary</h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between font-body">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between font-body text-green-600">
                      <span>Savings</span>
                      <span>-₹{savings}</span>
                    </div>
                    <div className="flex justify-between font-body">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                    </div>
                    {shipping > 0 && (
                      <p className="text-sm font-body text-muted-foreground">
                        Add ₹{500 - subtotal} more for free shipping
                      </p>
                    )}
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="flex justify-between text-lg font-heading font-bold mb-6">
                    <span>Total</span>
                    <span className="text-nutrilock-orange">₹{total}</span>
                  </div>
                  
                  <Button 
                    className="w-full bg-nutrilock-orange hover:bg-nutrilock-orange-deep shine-effect glow-button font-body text-lg py-6 mb-4"
                    disabled={cartItems.some(item => !item.inStock)}
                  >
                    Proceed to Checkout
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="w-full border-nutrilock-orange text-nutrilock-orange hover:bg-nutrilock-orange hover:text-white font-body"
                  >
                    Continue Shopping
                  </Button>
                  
                  {/* Trust Indicators */}
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center space-x-2 text-sm font-body text-muted-foreground">
                      <Shield className="h-4 w-4 text-nutrilock-orange" />
                      <span>Secure checkout with SSL encryption</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm font-body text-muted-foreground">
                      <Truck className="h-4 w-4 text-nutrilock-orange" />
                      <span>Free shipping on orders above ₹500</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;