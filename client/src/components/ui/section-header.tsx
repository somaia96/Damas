import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  description?: string;
  showMoreLink?: string;
  showMoreLabel?: string;
}

export function SectionHeader({
  title,
  description,
  showMoreLink,
  showMoreLabel = "Show More",
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        {description && (
          <p className="text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      {showMoreLink && (
        <Link href={showMoreLink}>
          <Button variant="outline" className="gap-1" data-testid={`button-show-more-${title.toLowerCase()}`}>
            {showMoreLabel}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      )}
    </div>
  );
}
