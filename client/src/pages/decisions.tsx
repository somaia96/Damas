import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContentCard } from "@/components/cards/content-card";
import { ContentSkeleton } from "@/components/ui/content-skeleton";
import { FileCheck } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { Decision } from "@shared/schema";

const ITEMS_PER_PAGE = 9;

export default function DecisionsPage() {
  const [page, setPage] = useState(1);

  const { data: decisionItems, isLoading } = useQuery<Decision[]>({
    queryKey: ["/api/decisions"],
  });

  const totalPages = Math.ceil((decisionItems?.length || 0) / ITEMS_PER_PAGE);
  const paginatedItems = (decisionItems || []).slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-page-title">
              Decisions
            </h1>
            <p className="text-muted-foreground">
              View the latest decisions and resolutions made by our council.
            </p>
          </div>

          {isLoading ? (
            <ContentSkeleton count={9} showImage={false} />
          ) : paginatedItems.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedItems.map((item) => (
                  <ContentCard
                    key={item.id}
                    title={item.title}
                    content={item.content}
                    category={item.category}
                    date={item.createdAt ? new Date(item.createdAt).toLocaleDateString() : undefined}
                    icon={<FileCheck className="h-5 w-5" />}
                    testId={`card-decision-${item.id}`}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          data-testid="button-prev-page"
                        />
                      </PaginationItem>
                      {Array.from({ length: Math.min(7, totalPages) }).map((_, i) => {
                        const pageNum = i + 1;
                        return (
                          <PaginationItem key={pageNum}>
                            <PaginationLink
                              onClick={() => setPage(pageNum)}
                              isActive={page === pageNum}
                              className="cursor-pointer"
                              data-testid={`button-page-${pageNum}`}
                            >
                              {pageNum}
                            </PaginationLink>
                          </PaginationItem>
                        );
                      })}
                      <PaginationItem>
                        <PaginationNext
                          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                          className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          data-testid="button-next-page"
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <FileCheck className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">No Decisions Posted</h2>
              <p className="text-muted-foreground">
                Check back later for new decisions and resolutions.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
