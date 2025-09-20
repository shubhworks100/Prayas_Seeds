import ScrollReveal from "@/components/ScrollReveal";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Lightbulb, Globe, Users } from "lucide-react";

export default function About() {
  const stats = [
    { value: "5,000+", label: "Farmers Served", description: "Across 15 countries worldwide" },
    { value: "25,000", label: "Hectares Converted", description: "To organic farming practices" },
    { value: "200+", label: "Seed Varieties", description: "Carefully developed and tested" },
    { value: "35%", label: "Average Yield Increase", description: "Compared to conventional seeds" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Integrity",
      description: "Honest relationships built on trust, transparency, and ethical practices in all our interactions.",
      color: "bg-primary text-white"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuous research and development to create better solutions for sustainable agriculture.",
      color: "bg-secondary text-white"
    },
    {
      icon: Globe,
      title: "Sustainability",
      description: "Protecting our environment for future generations through responsible farming practices.",
      color: "bg-accent text-white"
    },
    {
      icon: Users,
      title: "Community",
      description: "Supporting farming communities worldwide with education, resources, and ongoing partnership.",
      color: "bg-muted text-white"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 fade-in" data-testid="text-about-hero-title">
            About Prayas Seeds
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto fade-in" data-testid="text-about-hero-description">
            Pioneering sustainable agriculture through innovation, dedication, and a deep commitment to organic farming excellence.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal className="slide-in-left">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-our-story-title">
                  Our Story
                </h2>
                <p className="text-lg text-muted-foreground mb-6" data-testid="text-story-paragraph-1">
                  Founded with a vision to transform agriculture, Prayas Seeds began as a small initiative by passionate agriculturalists who believed in the power of organic farming. Today, we're a leading provider of premium organic seeds, serving farmers across the globe.
                </p>
                <p className="text-lg text-muted-foreground mb-6" data-testid="text-story-paragraph-2">
                  Our journey started in rural India, where we witnessed firsthand the challenges farmers face with conventional farming methods. We dedicated ourselves to developing superior organic seed varieties that not only increase yield but also preserve soil health and biodiversity.
                </p>
                <p className="text-lg text-muted-foreground" data-testid="text-story-paragraph-3">
                  Through years of research, collaboration with agricultural experts, and continuous innovation, we've built a reputation for delivering seeds that empower farmers to achieve sustainable success while caring for our planet.
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal className="slide-in-right">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Prayas Seeds organic farming story" 
                  className="rounded-xl shadow-lg w-full h-auto organic-shadow-lg"
                  data-testid="img-our-story"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-values-title">
                Our Values
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-values-description">
                These core principles guide everything we do, from seed development to farmer relationships.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={index}>
                <div className="text-center">
                  <div className={`rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 ${value.color}`}>
                    <value.icon className="text-3xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`text-value-title-${index}`}>
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-value-description-${index}`}>
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-impact-title">
                Our Impact
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-impact-description">
                Measuring success through the positive changes we bring to farming communities and the environment.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={index}>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2" data-testid={`text-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-foreground mb-2" data-testid={`text-stat-label-${index}`}>
                    {stat.label}
                  </div>
                  <p className="text-muted-foreground" data-testid={`text-stat-description-${index}`}>
                    {stat.description}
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
