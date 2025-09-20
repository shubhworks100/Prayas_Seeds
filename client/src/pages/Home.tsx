import { Link } from "wouter";
import { ChevronRight, Tag, TrendingUp, Headphones, Truck, Leaf, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ScrollReveal from "@/components/ScrollReveal";
import { products } from "@/data/products";

export default function Home() {
  const featuredProducts = products.filter(product => product.bestseller).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
              Growing Tomorrow's <span className="text-accent">Organic Future</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto" data-testid="text-hero-description">
              Empowering farmers worldwide with premium organic seeds and sustainable farming solutions for a healthier planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button className="btn-primary px-8 py-4 text-lg font-semibold hover-lift" data-testid="button-explore-seeds">
                  Explore Our Seeds
                </Button>
              </Link>
              <Link href="/about">
                <Button 
                  variant="outline" 
                  className="bg-white text-primary px-8 py-4 text-lg font-semibold hover-lift border-white hover:bg-white/90"
                  data-testid="button-learn-more"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-mission-title">
                Our Mission
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-mission-description">
                To revolutionize agriculture through organic innovation, supporting farmers with high-quality seeds that promote sustainable farming practices and environmental stewardship.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal>
              <Card className="text-center hover-lift organic-shadow">
                <CardContent className="p-6">
                  <img 
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                    alt="Sustainable farming practices" 
                    className="rounded-lg mb-6 w-full h-48 object-cover"
                    data-testid="img-sustainable-growth"
                  />
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-sustainable-title">
                    Sustainable Growth
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-sustainable-description">
                    Promoting eco-friendly farming methods that preserve soil health and biodiversity for future generations.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal>
              <Card className="text-center hover-lift organic-shadow">
                <CardContent className="p-6">
                  <img 
                    src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                    alt="Premium organic seeds" 
                    className="rounded-lg mb-6 w-full h-48 object-cover"
                    data-testid="img-premium-quality"
                  />
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-quality-title">
                    Premium Quality
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-quality-description">
                    Carefully selected and tested organic seeds that ensure maximum yield and nutritional value.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal>
              <Card className="text-center hover-lift organic-shadow">
                <CardContent className="p-6">
                  <img 
                    src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                    alt="Farmer community support" 
                    className="rounded-lg mb-6 w-full h-48 object-cover"
                    data-testid="img-community-support"
                  />
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-community-title">
                    Community Support
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-community-description">
                    Building strong relationships with farmers through education, support, and shared success.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-featured-products-title">
                Featured Products
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-featured-products-description">
                Discover our most popular organic seeds, trusted by farmers worldwide for their exceptional quality and yield.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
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
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
                        {product.price}
                      </span>
                      <Link href={`/products/${product.id}`}>
                        <Button className="btn-primary text-sm font-medium" data-testid={`button-view-details-${product.id}`}>
                          View Details
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
          
          <ScrollReveal>
            <div className="text-center mt-12">
              <Link href="/products">
                <Button className="btn-primary px-8 py-4 text-lg font-semibold hover-lift" data-testid="button-view-all-products">
                  View All Products
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-why-choose-title">
                Why Choose Prayas Seeds?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-why-choose-description">
                We're committed to providing farmers with the tools they need for successful, sustainable agriculture.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Tag,
                title: "Certified Organic",
                description: "All our seeds are certified organic, ensuring the highest quality and safety standards.",
                color: "bg-primary/10 text-primary"
              },
              {
                icon: TrendingUp,
                title: "High Yield",
                description: "Our varieties are selected for maximum productivity without compromising quality.",
                color: "bg-secondary/10 text-secondary"
              },
              {
                icon: Headphones,
                title: "Expert Support",
                description: "Our agricultural experts provide ongoing support throughout your growing season.",
                color: "bg-accent/10 text-accent"
              },
              {
                icon: Truck,
                title: "Fast Delivery",
                description: "Quick and reliable shipping to ensure your seeds arrive fresh and ready to plant.",
                color: "bg-muted/20 text-primary"
              },
              {
                icon: Leaf,
                title: "Eco-Friendly",
                description: "Sustainable packaging and environmentally responsible farming practices.",
                color: "bg-primary/10 text-primary"
              },
              {
                icon: DollarSign,
                title: "Fair Pricing",
                description: "Competitive prices that provide excellent value for premium organic seeds.",
                color: "bg-secondary/10 text-secondary"
              }
            ].map((feature, index) => (
              <ScrollReveal key={index}>
                <div className="text-center">
                  <div className={`rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 ${feature.color}`}>
                    <feature.icon className="text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
