import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ShoppingCart, Heart, Star, Package, BookOpen, Leaf, Coffee, Zap, AlertTriangle, RefreshCw } from "lucide-react";
import MobileLayout from "@/components/mobile-layout";
import BottomNavigation from "@/components/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import type { WellnessProduct } from "@/../../shared/schema";

const categories = [
  { id: 'meditation', name: 'Meditation', icon: Leaf, color: 'bg-green-100 text-green-600' },
  { id: 'supplements', name: 'Supplements', icon: Package, color: 'bg-blue-100 text-blue-600' },
  { id: 'books', name: 'Books', icon: BookOpen, color: 'bg-purple-100 text-purple-600' },
  { id: 'courses', name: 'Courses', icon: Zap, color: 'bg-orange-100 text-orange-600' },
  { id: 'wellness', name: 'Wellness', icon: Heart, color: 'bg-pink-100 text-pink-600' },
];

export default function WellnessStore() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { user } = useAuth();

  const { data: products = [], isLoading, error } = useQuery<WellnessProduct[]>({
    queryKey: ["/api/wellness-products", selectedCategory],
    queryFn: async () => {
      const res = await fetch(`/api/wellness-products?category=${selectedCategory}`);
      if (!res.ok) {
        throw new Error('Network response was not ok');
      }
      return res.json();
    },
    enabled: !!user, // Only fetch when user is authenticated
  });

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category.toLowerCase());
    return cat ? cat.icon : Package;
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category.toLowerCase());
    return cat ? cat.color : 'bg-gray-100 text-gray-600';
  };

  if (isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </MobileLayout>
    );
  }

  if (error) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-red-600 mb-4">Error loading products: {error.message}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <header className="gradient-bg text-white p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-semibold">Wellness Store</h1>
            <p className="text-blue-100 text-sm">Curated products for your wellness journey</p>
          </div>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === 'all' 
                ? 'bg-white text-primary' 
                : 'bg-white bg-opacity-20 text-white'
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id 
                  ? 'bg-white text-primary' 
                  : 'bg-white bg-opacity-20 text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </header>

      <main className="px-6 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gray-100 relative">
                {product.imageUrl ? (
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-full ${getCategoryColor(product.category)} flex items-center justify-center`}>
                      {React.createElement(getCategoryIcon(product.category), { className: "w-8 h-8" })}
                    </div>
                  </div>
                )}
              </div>
              
              <CardContent className="p-3">
                <div className="mb-2">
                  <Badge variant="secondary" className="text-xs mb-1">
                    {product.category}
                  </Badge>
                  <h3 className="font-medium text-gray-800 text-sm line-clamp-2 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                    {product.description}
                  </p>
                </div>
                
                <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button size="sm" className="w-full text-xs px-3 py-1.5">
                    Buy on Amazon
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try selecting a different category or check back later.</p>
          </div>
        )}
      </main>

      <BottomNavigation />
    </MobileLayout>
  );
}