import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

interface ContentCardProps {
  title: string;
  content: string;
  image?: string | null;
  date?: string | null;
  location?: string | null;
  category?: string | null;
  icon?: React.ReactNode;
  onClick?: () => void;
  testId?: string;
}

export function ContentCard({
  title,
  content,
  image,
  date,
  location,
  category,
  icon,
  onClick,
  testId,
}: ContentCardProps) {
  return (
    <Card
      className={`overflow-hidden transition-all duration-200 ${onClick ? "cursor-pointer hover-elevate" : ""}`}
      onClick={onClick}
      data-testid={testId}
    >
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold line-clamp-2">{title}</CardTitle>
          {icon && <div className="text-primary shrink-0">{icon}</div>}
        </div>
        {category && (
          <Badge variant="secondary" className="w-fit text-xs">
            {category}
          </Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-3">{content}</p>
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          {date && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {date}
            </span>
          )}
          {location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {location}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
