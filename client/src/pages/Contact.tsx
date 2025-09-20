import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import ScrollReveal from "@/components/ScrollReveal";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      interest: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Implement actual form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for your interest. Our team will contact you soon.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        interest: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      details: ["123 Agricultural Hub", "Green Valley District", "Mumbai, Maharashtra 400001", "India"],
      color: "bg-primary"
    },
    {
      icon: Phone,
      title: "Phone & WhatsApp",
      details: ["+91 98765 43210", "Available Mon-Sat, 9 AM - 6 PM IST"],
      color: "bg-secondary"
    },
    {
      icon: Mail,
      title: "Email Support",
      details: ["info@prayasseeds.com", "sales@prayasseeds.com"],
      color: "bg-accent"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 4:00 PM", "Sunday: Closed"],
      color: "bg-muted"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 fade-in" data-testid="text-contact-hero-title">
            Contact Us
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto fade-in" data-testid="text-contact-hero-description">
            Ready to start your organic farming journey? Get in touch with our team of experts today.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8" data-testid="text-send-message-title">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="form-contact">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      data-testid="input-name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full"
                      data-testid="input-phone"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                      Company/Farm Name
                    </label>
                    <Input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full"
                      data-testid="input-company"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-foreground mb-2">
                      Area of Interest
                    </label>
                    <Select onValueChange={handleSelectChange} value={formData.interest}>
                      <SelectTrigger className="w-full" data-testid="select-interest">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vegetables">Vegetable Seeds</SelectItem>
                        <SelectItem value="grains">Grains & Cereals</SelectItem>
                        <SelectItem value="herbs">Herbs & Spices</SelectItem>
                        <SelectItem value="consultation">Farming Consultation</SelectItem>
                        <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="Tell us about your farming needs, questions, or how we can help you..."
                      data-testid="textarea-message"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="btn-primary w-full px-8 py-4 text-lg font-semibold hover-lift"
                    disabled={isSubmitting}
                    data-testid="button-send-message"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </ScrollReveal>
            
            {/* Contact Information */}
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8" data-testid="text-get-in-touch-title">
                  Get in Touch
                </h2>
                
                <div className="space-y-8">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start">
                      <div className={`rounded-full p-3 mr-4 flex-shrink-0 ${info.color}`}>
                        <info.icon className="text-white text-xl" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2" data-testid={`text-contact-info-title-${index}`}>
                          {info.title}
                        </h3>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-muted-foreground" data-testid={`text-contact-info-detail-${index}-${detailIndex}`}>
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Social Media Links */}
                <div className="mt-12">
                  <h3 className="text-xl font-semibold text-foreground mb-6" data-testid="text-follow-us-title">
                    Follow Us
                  </h3>
                  <div className="flex space-x-4">
                    {[
                      { icon: Facebook, name: "facebook" },
                      { icon: Instagram, name: "instagram" },
                      { icon: Linkedin, name: "linkedin" },
                      { icon: Youtube, name: "youtube" }
                    ].map((social, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="icon"
                        className="bg-primary hover:bg-primary/80 text-white p-3 rounded-full transition duration-300 hover-lift"
                        data-testid={`button-social-${social.name}`}
                      >
                        <social.icon className="text-xl" />
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
