import { useParams, Link } from "wouter";
import { ArrowLeft, Download, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { products } from "@/data/products";
import ScrollReveal from "@/components/ScrollReveal";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4" data-testid="text-product-not-found">
            Product not found
          </h1>
          <Link href="/products">
            <Button className="btn-primary" data-testid="button-back-to-products">
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleDownloadBrochure = () => {
    // TODO: Implement actual PDF download
    alert("Product brochure download will be implemented with backend integration.");
  };

  const benefits = [
    "High germination rate (90%+)",
    "Disease and pest resistant", 
    "Suitable for organic farming",
    "Extended shelf life",
    "Expert cultivation support included"
  ];

  const usageSteps = [
    { step: "1. Soil Preparation:", description: "Ensure well-drained, fertile soil with pH 6.0-7.0" },
    { step: "2. Sowing:", description: "Plant seeds at recommended depth and spacing" },
    { step: "3. Watering:", description: "Maintain consistent moisture without waterlogging" },
    { step: "4. Care:", description: "Follow organic pest management practices" },
    { step: "5. Harvest:", description: "Harvest at optimal maturity for best quality" }
  ];

  return (
    <div>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollReveal className="fade-in">
              <div>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="rounded-lg shadow-lg w-full h-96 object-cover mb-6 organic-shadow-lg"
                  data-testid="img-product-main"
                />
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((index) => (
                    <img 
                      key={index}
                      src={product.image} 
                      alt={`${product.name} view ${index}`} 
                      className="rounded-lg shadow-md h-24 object-cover cursor-pointer hover-lift"
                      data-testid={`img-product-thumbnail-${index}`}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal className="fade-in">
              <div>
                <div className="mb-4">
                  <Link href="/products">
                    <Button 
                      variant="ghost" 
                      className="text-primary hover:text-primary/80 mb-4 p-0"
                      data-testid="button-back-to-products"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" /> 
                      Back to Products
                    </Button>
                  </Link>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-product-title">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-6 mb-6">
                  <span className="text-3xl font-bold text-primary" data-testid="text-product-price">
                    {product.price}
                  </span>
                  <span className="text-muted-foreground" data-testid="text-product-sku">
                    SKU: {product.sku}
                  </span>
                  <span className="text-muted-foreground" data-testid="text-product-mou">
                    MOU: {product.mou}
                  </span>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-product-description-title">
                    Product Description
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4" data-testid="text-product-description">
                    {product.description}
                  </p>
                  <p className="text-muted-foreground" data-testid="text-product-extended-description">
                    Our <strong>{product.name.toLowerCase()}</strong> are carefully selected and tested to ensure maximum yield and quality. 
                    These <span className="text-primary font-medium">organic seeds</span> are perfect for farmers looking to implement 
                    sustainable farming practices while maintaining high productivity.
                  </p>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-benefits-title">
                    Benefits for Farmers
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center" data-testid={`text-benefit-${index}`}>
                        <Check className="text-primary mr-3 h-5 w-5 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-usage-title">
                    Usage Instructions
                  </h3>
                  <Card className="bg-background">
                    <CardContent className="p-6">
                      <ol className="space-y-2 text-muted-foreground">
                        {usageSteps.map((item, index) => (
                          <li key={index} data-testid={`text-usage-step-${index}`}>
                            <strong>{item.step}</strong> {item.description}
                          </li>
                        ))}
                      </ol>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    onClick={handleDownloadBrochure}
                    className="btn-primary px-8 py-4 text-lg font-semibold hover-lift"
                    data-testid="button-download-brochure"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Brochure
                  </Button>
                  <Link href="/contact">
                    <Button 
                      className="btn-secondary px-8 py-4 text-lg font-semibold hover-lift"
                      data-testid="button-contact-pricing"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Contact for Pricing
                    </Button>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
