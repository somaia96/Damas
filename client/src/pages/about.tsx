import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MemberCard } from "@/components/cards/member-card";
import { MemberSkeleton } from "@/components/ui/content-skeleton";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Users } from "lucide-react";
import type { Member } from "@shared/schema";

export default function AboutPage() {
  const { data: members, isLoading } = useQuery<Member[]>({
    queryKey: ["/api/members"],
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="text-center max-w-4xl mx-auto mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-page-title">
              About Us
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Civic Portal is dedicated to fostering transparency, accountability, 
              and community engagement. We serve as the bridge between citizens and 
              their local government, ensuring that every voice is heard and every 
              concern is addressed.
            </p>
          </section>

          <section className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">10+</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Years of Service</h3>
                <p className="text-sm text-muted-foreground">
                  Serving our community with dedication and commitment.
                </p>
              </div>
              <div className="p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">5K+</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Complaints Resolved</h3>
                <p className="text-sm text-muted-foreground">
                  Successfully addressing citizen concerns and issues.
                </p>
              </div>
              <div className="p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">100%</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Commitment</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated to transparency and public service.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Our Team
            </h2>
            
            {isLoading ? (
              <MemberSkeleton count={3} />
            ) : members && members.length > 0 ? (
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full max-w-5xl mx-auto"
              >
                <CarouselContent className="-ml-4">
                  {members.map((member) => (
                    <CarouselItem key={member.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                      <MemberCard
                        name={member.name}
                        role={member.role}
                        bio={member.bio}
                        image={member.image}
                        testId={`card-member-${member.id}`}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" data-testid="button-carousel-prev" />
                <CarouselNext className="hidden md:flex" data-testid="button-carousel-next" />
              </Carousel>
            ) : (
              <div className="text-center py-16">
                <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Team Members Coming Soon</h3>
                <p className="text-muted-foreground">
                  Our team information will be available shortly.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
