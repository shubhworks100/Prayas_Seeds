import ScrollReveal from "@/components/ScrollReveal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Mail } from "lucide-react";
import { teamMembers } from "@/data/team";

export default function Team() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 fade-in" data-testid="text-team-hero-title">
            Our Team
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto fade-in" data-testid="text-team-hero-description">
            Meet the passionate experts behind Prayas Seeds, dedicated to advancing sustainable agriculture worldwide.
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {teamMembers.map((member, index) => (
              <ScrollReveal key={member.id}>
                <Card className="text-center hover-lift organic-shadow group" data-testid={`card-team-member-${member.id}`}>
                  <CardContent className="p-8">
                    <div className="relative mb-6">
                      <img 
                        src={member.image} 
                        alt={`${member.name} - ${member.position}`} 
                        className="rounded-full w-48 h-48 object-cover mx-auto shadow-lg group-hover:shadow-xl transition duration-300"
                        data-testid={`img-team-member-${member.id}`}
                      />
                      <div className="absolute inset-0 bg-primary/20 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                        <div className="flex space-x-3">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="bg-white/90 text-primary hover:bg-white rounded-full"
                            data-testid={`button-linkedin-${member.id}`}
                          >
                            <Linkedin className="h-5 w-5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="bg-white/90 text-primary hover:bg-white rounded-full"
                            data-testid={`button-email-${member.id}`}
                          >
                            <Mail className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2" data-testid={`text-member-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <p className="text-lg text-primary font-semibold mb-4" data-testid={`text-member-position-${member.id}`}>
                      {member.position}
                    </p>
                    <p className="text-muted-foreground" data-testid={`text-member-bio-${member.id}`}>
                      {member.bio}
                    </p>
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
