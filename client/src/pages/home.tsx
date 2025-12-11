import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContentCard } from "@/components/cards/content-card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContentSkeleton } from "@/components/ui/content-skeleton";
import { Button } from "@/components/ui/button";
import { Newspaper, Calendar, Briefcase, FileCheck, ArrowRight } from "lucide-react";
import type { News, Event, Service, Decision } from "@shared/schema";

export default function Home() {
  const { data: newsItems, isLoading: newsLoading } = useQuery<News[]>({
    queryKey: ["/api/news"],
  });

  const { data: eventItems, isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const { data: serviceItems, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const { data: decisionItems, isLoading: decisionsLoading } = useQuery<Decision[]>({
    queryKey: ["/api/decisions"],
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-hero-title">
                Your Voice Matters
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Welcome to the Civic Portal. Stay informed with the latest news, events, 
                and decisions. Access our services and submit your complaints directly to our team.
              </p>
              <Link href="/complaint">
                <Button size="lg" className="gap-2" data-testid="button-submit-complaint-hero">
                  Submit a Complaint
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Latest News"
            description="Stay updated with the latest announcements"
            showMoreLink="/news"
          />
          {newsLoading ? (
            <ContentSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(newsItems || []).slice(0, 4).map((item) => (
                <ContentCard
                  key={item.id}
                  title={item.title}
                  content={item.content}
                  image={item.image}
                  date={item.createdAt ? new Date(item.createdAt).toLocaleDateString() : undefined}
                  icon={<Newspaper className="h-5 w-5" />}
                  testId={`card-news-${item.id}`}
                />
              ))}
              {(!newsItems || newsItems.length === 0) && (
                <p className="text-muted-foreground col-span-full text-center py-8">
                  No news available at this time.
                </p>
              )}
            </div>
          )}
        </section>

        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Upcoming Events"
              description="Join us at our upcoming community events"
              showMoreLink="/events"
            />
            {eventsLoading ? (
              <ContentSkeleton count={4} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(eventItems || []).slice(0, 4).map((item) => (
                  <ContentCard
                    key={item.id}
                    title={item.title}
                    content={item.content}
                    image={item.image}
                    date={item.date}
                    location={item.location}
                    icon={<Calendar className="h-5 w-5" />}
                    testId={`card-event-${item.id}`}
                  />
                ))}
                {(!eventItems || eventItems.length === 0) && (
                  <p className="text-muted-foreground col-span-full text-center py-8">
                    No events scheduled at this time.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Services"
            description="Discover the services we offer to our community"
            showMoreLink="/services"
          />
          {servicesLoading ? (
            <ContentSkeleton count={4} showImage={false} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(serviceItems || []).slice(0, 4).map((item) => (
                <ContentCard
                  key={item.id}
                  title={item.title}
                  content={item.content}
                  icon={<Briefcase className="h-5 w-5" />}
                  testId={`card-service-${item.id}`}
                />
              ))}
              {(!serviceItems || serviceItems.length === 0) && (
                <p className="text-muted-foreground col-span-full text-center py-8">
                  No services available at this time.
                </p>
              )}
            </div>
          )}
        </section>

        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Recent Decisions"
              description="View the latest decisions and resolutions"
              showMoreLink="/decisions"
            />
            {decisionsLoading ? (
              <ContentSkeleton count={4} showImage={false} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(decisionItems || []).slice(0, 4).map((item) => (
                  <ContentCard
                    key={item.id}
                    title={item.title}
                    content={item.content}
                    category={item.category}
                    icon={<FileCheck className="h-5 w-5" />}
                    testId={`card-decision-${item.id}`}
                  />
                ))}
                {(!decisionItems || decisionItems.length === 0) && (
                  <p className="text-muted-foreground col-span-full text-center py-8">
                    No decisions available at this time.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
