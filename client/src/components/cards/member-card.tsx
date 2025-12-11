import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface MemberCardProps {
  name: string;
  role: string;
  bio?: string | null;
  image?: string | null;
  testId?: string;
}

export function MemberCard({ name, role, bio, image, testId }: MemberCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="text-center p-6" data-testid={testId}>
      <CardContent className="p-0 space-y-4">
        <Avatar className="w-24 h-24 mx-auto">
          <AvatarImage src={image || undefined} alt={name} />
          <AvatarFallback className="text-2xl bg-primary/10 text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-xl font-semibold text-foreground">{name}</h3>
          <p className="text-sm text-primary font-medium">{role}</p>
        </div>
        {bio && (
          <p className="text-sm text-muted-foreground line-clamp-3">{bio}</p>
        )}
      </CardContent>
    </Card>
  );
}
