import { FormEvent, useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import TestimonialCard from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, ChevronRight, MessageSquare, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { ApiValidationError, submitTestimonial } from "@/lib/api";
import { TestimonialItem } from "@/types/portfolio";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

const TestimonialsSection = ({ testimonials }: TestimonialsSectionProps) => {
  const queryClient = useQueryClient();
  const count = testimonials.length;
  const visibleCount = Math.min(3, count);
  const [startIndex, setStartIndex] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (startIndex >= count && count > 0) {
      setStartIndex(0);
    }
  }, [count, startIndex]);

  const nextSlide = useCallback(() => {
    if (count <= 3) return;
    setStartIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prevSlide = useCallback(() => {
    if (count <= 3) return;
    setStartIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Auto-slide only when there are more than 3 comments
  useEffect(() => {
    if (count <= 3) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [count, nextSlide]);

  const visibleIndices = Array.from(
    { length: visibleCount },
    (_, offset) => (startIndex + offset) % count
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      await submitTestimonial({
        name: name.trim(),
        email: email.trim(),
        role: role.trim() || undefined,
        testimonial: comment.trim(),
      });

      await queryClient.invalidateQueries({ queryKey: ["portfolio"] });

      toast({
        title: "អរគុណសម្រាប់មតិយោបល់!",
        description: "មតិយោបល់របស់អ្នកត្រូវបានរក្សាទុក និងបង្ហាញរួចរាល់។",
      });

      setName("");
      setEmail("");
      setRole("");
      setComment("");
      setStartIndex(0);
    } catch (error) {
      if (error instanceof ApiValidationError) {
        setErrors(error.errors);
        toast({
          variant: "destructive",
          title: "សូមពិនិត្យព័ត៌មាន",
          description: error.message,
        });
      } else {
        toast({
          variant: "destructive",
          title: "មិនអាចផ្ញើមតិយោបល់បានទេ",
          description: "សូមពិនិត្យការតភ្ជាប់ទៅ Laravel backend ហើយព្យាយាមម្តងទៀត។",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const gridClass =
    visibleCount === 1
      ? "grid grid-cols-1 max-w-md mx-auto gap-6"
      : visibleCount === 2
        ? "grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto gap-6"
        : "grid grid-cols-1 md:grid-cols-3 gap-6";

  return (
    <section id="testimonials" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <MessageSquare className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          មតិយោបល់
        </h2>

        <p className="section-copy mb-12">
          មតិយោបល់ពិតពីអ្នកទស្សនា និងអ្នកសហការ។ អ្នកអាចបញ្ចេញមតិយោបល់ដោយបំពេញឈ្មោះ
          និងអ៊ីមែលខាងក្រោម (អ៊ីមែលមិនត្រូវបានបង្ហាញជាសាធារណៈទេ)។
        </p>

        <div className="max-w-5xl mx-auto space-y-8">
          {/* Comments Display */}
          <div className="surface-panel relative overflow-hidden p-4 md:p-6">
            {count === 0 ? (
              <div className="py-12 text-center text-muted-foreground">
                មិនទាន់មានមតិយោបល់នៅឡើយទេ។ ក្លាយជាអ្នកដំបូងដែលបញ្ចេញមតិយោបល់ខាងក្រោម!
              </div>
            ) : (
              <>
                {count > 3 && (
                  <>
                    <div className="absolute inset-y-0 left-2 flex items-center z-10">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-white/90 shadow-md backdrop-blur hover:bg-white dark:bg-slate-900/80 dark:hover:bg-slate-800"
                        onClick={prevSlide}
                        aria-label="មតិមុន"
                      >
                        <ChevronLeft className="h-6 w-6" />
                      </Button>
                    </div>

                    <div className="absolute inset-y-0 right-2 flex items-center z-10">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-white/90 shadow-md backdrop-blur hover:bg-white dark:bg-slate-900/80 dark:hover:bg-slate-800"
                        onClick={nextSlide}
                        aria-label="មតិបន្ទាប់"
                      >
                        <ChevronRight className="h-6 w-6" />
                      </Button>
                    </div>
                  </>
                )}

                <div className="overflow-hidden py-6 md:py-8">
                  <div className={gridClass}>
                    {visibleIndices.map((index) => {
                      const item = testimonials[index];
                      return (
                        <div
                          key={item.id}
                          className="transition-all duration-500 transform"
                        >
                          <TestimonialCard
                            name={item.name}
                            role={item.role}
                            testimonial={item.testimonial}
                            image={item.image ?? undefined}
                            className="h-full"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {count > 3 && (
                  <div className="flex justify-center mt-4">
                    {testimonials.map((item, index) => {
                      const isActive = visibleIndices.includes(index);
                      return (
                        <button
                          key={item.id}
                          className={`w-2 h-2 rounded-full mx-1 transition-colors ${
                            isActive
                              ? "bg-khmer-primary dark:bg-khmer-secondary"
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                          onClick={() => setStartIndex(index)}
                          aria-label={`មតិទី ${index + 1}`}
                        ></button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Add Comment Form */}
          <div className="surface-panel p-6 md:p-8 max-w-3xl mx-auto">
            <h3 className="text-xl font-bold mb-2">បញ្ចេញមតិយោបល់</h3>
            <p className="text-sm text-muted-foreground mb-5">
              សូមបញ្ចូលឈ្មោះ និងអ៊ីមែលរបស់អ្នក ដើម្បីផ្ញើមតិយោបល់មកកាន់គេហទំព័រ។
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="comment-name" className="block text-sm font-medium mb-1">
                    ឈ្មោះ *
                  </label>
                  <Input
                    id="comment-name"
                    required
                    placeholder="ឈ្មោះរបស់អ្នក"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-destructive">{errors.name[0]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="comment-email" className="block text-sm font-medium mb-1">
                    អ៊ីមែល *
                  </label>
                  <Input
                    id="comment-email"
                    type="email"
                    required
                    placeholder="example@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-destructive">{errors.email[0]}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="comment-role" className="block text-sm font-medium mb-1">
                  តួនាទី ឬ ក្រុមហ៊ុន (ស្រេចចិត្ត)
                </label>
                <Input
                  id="comment-role"
                  placeholder="ឧ. Developer, Designer ឬ និស្សិត"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
                {errors.role && (
                  <p className="mt-1 text-xs text-destructive">{errors.role[0]}</p>
                )}
              </div>

              <div>
                <label htmlFor="comment-body" className="block text-sm font-medium mb-1">
                  មតិយោបល់ *
                </label>
                <Textarea
                  id="comment-body"
                  required
                  rows={4}
                  placeholder="សរសេរមតិយោបល់របស់អ្នកនៅទីនេះ..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                {errors.testimonial && (
                  <p className="mt-1 text-xs text-destructive">{errors.testimonial[0]}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-gradient-to-r from-khmer-primary to-khmer-secondary text-white shadow-lg shadow-khmer-primary/20 hover:shadow-xl hover:shadow-khmer-primary/25"
              >
                {isSubmitting ? (
                  "កំពុងផ្ញើ..."
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" /> ផ្ញើមតិយោបល់
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
