import { Link } from "wouter";
import { Leaf, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter subscription
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <footer className="bg-foreground text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <Leaf className="text-primary text-3xl mr-3" />
              <span className="text-2xl font-bold">Prayas Seeds</span>
            </div>
            <p className="text-white/80 mb-6 max-w-md">
              Empowering farmers worldwide with premium organic seeds and sustainable 
              farming solutions for a healthier planet and brighter future.
            </p>
            <div className="flex space-x-4">
              <Button 
                variant="ghost" 
                size="icon"
                className="bg-primary hover:bg-primary/80 p-2 rounded-full transition duration-300"
                data-testid="social-facebook"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                className="bg-primary hover:bg-primary/80 p-2 rounded-full transition duration-300"
                data-testid="social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                className="bg-primary hover:bg-primary/80 p-2 rounded-full transition duration-300"
                data-testid="social-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                className="bg-primary hover:bg-primary/80 p-2 rounded-full transition duration-300"
                data-testid="social-youtube"
              >
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/">
                  <span className="text-white/80 hover:text-white transition duration-300 cursor-pointer" data-testid="footer-home">
                    Home
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="text-white/80 hover:text-white transition duration-300 cursor-pointer" data-testid="footer-about">
                    About Us
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <span className="text-white/80 hover:text-white transition duration-300 cursor-pointer" data-testid="footer-products">
                    Products
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/team">
                  <span className="text-white/80 hover:text-white transition duration-300 cursor-pointer" data-testid="footer-team">
                    Our Team
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-white/80 hover:text-white transition duration-300 cursor-pointer" data-testid="footer-contact">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
            <p className="text-white/80 mb-4">
              Subscribe to get updates on new products and farming tips.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3" data-testid="newsletter-form">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border border-white/20 text-white placeholder-white/60 focus:ring-2 focus:ring-primary"
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit" 
                className="btn-primary font-medium"
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/60">
            © 2024 Prayas Seeds. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
