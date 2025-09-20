import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ScrollReveal from "@/components/ScrollReveal";
import { products } from "@/data/products";
import { ChevronRight } from "lucide-react";

export default function Products() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const categories = [
    { id: "all", name: "All Products" },
    { id: "vegetables", name: "Vegetables" },
    { id: "grains", name: "Grains & Cereals" },
    { id: "herbs", name: "Herbs & Spices" },
    { id: "bestsellers", name: "Best Sellers" },
  ];

  const filteredProducts = selectedFilter === "all" 
    ? products 
    : selectedFilter === "bestsellers"
    ? products.filter(p => p.bestseller)
    : products.filter(p => p.category === selectedFilter);

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 fade-in" data-testid="text-products-hero-title">
            Our Products
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto fade-in" data-testid="text-products-hero-description">
            Discover our comprehensive range of premium organic seeds, carefully selected for superior quality and performance.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedFilter(category.id)}
                className={`filter-btn ${selectedFilter === category.id ? "active" : ""}`}
                data-testid={`filter-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ScrollReveal key={product.id}>
                <Card className="hover-lift organic-shadow overflow-hidden" data-testid={`card-product-${product.id}`}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-48 object-cover"
                    data-testid={`img-product-${product.id}`}
                  />
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-product-name-${product.id}`}>
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground mb-4" data-testid={`text-product-description-${product.id}`}>
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
                        {product.price}
                      </span>
                      <span className="text-sm text-muted-foreground" data-testid={`text-product-sku-${product.id}`}>
                        SKU: {product.sku}
                      </span>
                    </div>
                    <Link href={`/products/${product.id}`}>
                      <Button className="btn-primary w-full font-medium" data-testid={`button-view-details-${product.id}`}>
                        View Details
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
