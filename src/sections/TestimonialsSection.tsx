
import { useState, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "សុវណ្ណ វិសាល",
    role: "នាយកក្រុមហ៊ុនបច្ចេកវិទ្យា",
    testimonial: "ការងាររបស់ វិសុត ពិតជាអស្ចារ្យ និងប្រកបដោយវិជ្ជាជីវៈ។ គាត់មានសមត្ថភាពក្នុងការបង្កើតកម្មវិធីដែលឆ្លើយតបទៅនឹងតម្រូវការអតិថិជន និងប្រើប្រាស់បច្ចេកវិទ្យាថ្មីៗបានយ៉ាងល្អ។",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "សុភា មាលា",
    role: "នាយិកាផ្នែកទីផ្សារ",
    testimonial: "ខ្ញុំបានធ្វើការជាមួយ វិសុត លើគម្រោងគេហទំព័ររបស់យើង។ គាត់មានការយល់ដឹងយ៉ាងច្បាស់ពីតម្រូវការអាជីវកម្ម និងអាចបកប្រែទៅជាកម្មវិធីដែលមានគុណភាព។",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "បុរិន្ទ សុផល",
    role: "អ្នករចនា UI/UX",
    testimonial: "ខ្ញុំពេញចិត្តនឹងការធ្វើការជាមួយ​ វិសុត ណាស់។ គាត់មានការយល់ដឹងយ៉ាងជ្រាលជ្រៅពីបទពិសោធន៍អ្នកប្រើប្រាស់ និងអាចបង្កើតអន្តរកម្មដែលប្រើប្រាស់ងាយស្រួល។",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
  },
  {
    id: 4,
    name: "មករា ចន្ទី",
    role: "នាយកគ្រប់គ្រងគម្រោង",
    testimonial: "វិសុត គឺជាអ្នកអភិវឌ្ឍន៍លំដាប់កំពូល។ គាត់អាចដោះស្រាយបញ្ហាស្មុគស្មាញ និងធ្វើការងារបានសម្រេចតាមពេលវេលាកំណត់ជានិច្ច។",
    image: "https://randomuser.me/api/portraits/women/17.jpg",
  },
];

const TestimonialsSection = () => {
  const [currentTestimonials, setCurrentTestimonials] = useState<number[]>([0, 1, 2]);

  const nextSlide = () => {
    setCurrentTestimonials((prev) => 
      prev.map((index) => (index + 1) % testimonials.length)
    );
  };

  const prevSlide = () => {
    setCurrentTestimonials((prev) =>
      prev.map((index) => (index - 1 + testimonials.length) % testimonials.length)
    );
  };

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <MessageSquare className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          មតិយោបល់
        </h2>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Navigation Buttons */}
            <div className="absolute inset-y-0 left-0 flex items-center z-10">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/80 dark:bg-slate-900/80 shadow-md hover:bg-white dark:hover:bg-slate-800"
                onClick={prevSlide}
                aria-label="មតិមុន"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
            </div>

            <div className="absolute inset-y-0 right-0 flex items-center z-10">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/80 dark:bg-slate-900/80 shadow-md hover:bg-white dark:hover:bg-slate-800"
                onClick={nextSlide}
                aria-label="មតិបន្ទាប់"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>

            {/* Testimonial Cards */}
            <div className="overflow-hidden py-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {currentTestimonials.map((index, i) => (
                  <div
                    key={testimonials[index].id}
                    className="transition-all duration-500 transform"
                  >
                    <TestimonialCard
                      name={testimonials[index].name}
                      role={testimonials[index].role}
                      testimonial={testimonials[index].testimonial}
                      image={testimonials[index].image}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6">
              {testimonials.map((_, index) => {
                const isActive = currentTestimonials.includes(index);
                return (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full mx-1 transition-colors ${
                      isActive
                        ? "bg-khmer-primary dark:bg-khmer-secondary"
                        : "bg-gray-300 dark:bg-gray-600"
                    }`}
                    onClick={() => {
                      const baseIndex = index - (index % 3);
                      setCurrentTestimonials([
                        baseIndex % testimonials.length,
                        (baseIndex + 1) % testimonials.length,
                        (baseIndex + 2) % testimonials.length,
                      ]);
                    }}
                    aria-label={`មតិទី ${index + 1}`}
                  ></button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
