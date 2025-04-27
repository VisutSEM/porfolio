
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TestimonialCardProps {
  name: string;
  role: string;
  testimonial: string;
  image?: string;
  className?: string;
}

const TestimonialCard = ({
  name,
  role,
  testimonial,
  image,
  className = "",
}: TestimonialCardProps) => {
  // Create initials from the name
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Card
      className={`glassmorphism border-primary/20 card-effect ${className}`}
    >
      <CardContent className="p-6 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <Avatar className="w-16 h-16 border-2 border-khmer-primary">
            <AvatarImage src={image} />
            <AvatarFallback className="bg-khmer-primary text-white">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-2 -right-2 text-xl">💬</div>
        </div>

        <p className="mb-4 italic text-muted-foreground">"{testimonial}"</p>
        <div className="mt-auto">
          <h4 className="font-semibold">{name}</h4>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
