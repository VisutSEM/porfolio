
import { useState, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Visut",
    role: "នាយកក្រុមហ៊ុនបច្ចេកវិទ្យា",
    testimonial: "ការងាររបស់ វិសុត ពិតជាអស្ចារ្យ និងប្រកបដោយវិជ្ជាជីវៈ។ គាត់មានសមត្ថភាពក្នុងការបង្កើតកម្មវិធីដែលឆ្លើយតបទៅនឹងតម្រូវការអតិថិជន និងប្រើប្រាស់បច្ចេកវិទ្យាថ្មីៗបានយ៉ាងល្អ។",
    image: "https://scontent.fpnh11-1.fna.fbcdn.net/v/t39.30808-6/497805419_1620081888710763_1626677480553175807_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=TGwdbtQI8vsQ7kNvwESgf0V&_nc_oc=AdnoLqseU2dVNXONJ5l3eByfv0CDbkbRTU8L4N13j-_eA3sn16u3GFILfCgUXyqiOpA&_nc_zt=23&_nc_ht=scontent.fpnh11-1.fna&_nc_gid=ULET2u_pyjsa8AmyAfVGvQ&oh=00_AfLFSiVckdzoCe1EHuWHziozljM1GGnhJCPWiUec-IJWWQ&oe=6833E722",
  },
  {
    id: 2,
    name: "Seav Heng",
    role: "នាយិកាផ្នែកទីផ្សារ",
    testimonial: "ខ្ញុំបានធ្វើការជាមួយ វិសុត លើគម្រោងគេហទំព័ររបស់យើង។ គាត់មានការយល់ដឹងយ៉ាងច្បាស់ពីតម្រូវការអាជីវកម្ម និងអាចបកប្រែទៅជាកម្មវិធីដែលមានគុណភាព។",
    image: "https://scontent.fpnh11-1.fna.fbcdn.net/v/t39.30808-6/497541440_122126209022818602_8183801760002669632_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=7DSK1cmdzpQQ7kNvwGFul5-&_nc_oc=AdmNndqCqu1QMh1og5V1DC2SAn1zkwstNezEgwW-VaJYiy-Pdr6GlduCUykXJrEzVuE&_nc_zt=23&_nc_ht=scontent.fpnh11-1.fna&_nc_gid=GHV3fUBXv2EDOD1QVhSIOg&oh=00_AfIEmzzFxzjtiqsMIKbWTazlBehjKddhvVW9bmIgA6fX1g&oe=6833B920",
  },
  {
    id: 3,
    name: "Hak Mouyshang",
    role: "អ្នករចនា UI/UX",
    testimonial: "ខ្ញុំពេញចិត្តនឹងការធ្វើការជាមួយ​ វិសុត ណាស់។ គាត់មានការយល់ដឹងយ៉ាងជ្រាលជ្រៅពីបទពិសោធន៍អ្នកប្រើប្រាស់ និងអាចបង្កើតអន្តរកម្មដែលប្រើប្រាស់ងាយស្រួល។",
    image: "https://scontent.fpnh11-1.fna.fbcdn.net/v/t39.30808-6/486782642_1705534710362570_299244655913855834_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=T1YNLgxpeCoQ7kNvwGlwjpe&_nc_oc=Adk56M0KaGE0sKXV_ZnT-QoQipD0yTicwnKwracW-ChQ-XWcRxWIiLOgfPT_TnQZThA&_nc_zt=23&_nc_ht=scontent.fpnh11-1.fna&_nc_gid=q1EgoXRqyL8eEFCjH1hzKQ&oh=00_AfJXIw1yhn_P7wz3qRMYyzK5r9-AzauuN7hO5bxIXpsy2g&oe=6833B6CC",
  },
  {
    id: 4,
    name: "Meng Hai",
    role: "នាយកគ្រប់គ្រងគម្រោង",
    testimonial: "វិសុត គឺជាអ្នកអភិវឌ្ឍន៍លំដាប់កំពូល។ គាត់អាចដោះស្រាយបញ្ហាស្មុគស្មាញ និងធ្វើការងារបានសម្រេចតាមពេលវេលាកំណត់ជានិច្ច។",
    image: "https://scontent.fpnh11-2.fna.fbcdn.net/v/t39.30808-6/489905217_589506164150377_7587723342327902456_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=oj8voL7G290Q7kNvwHbfTF5&_nc_oc=AdlIWhpCVmEGEsEnJu5vyqaCtNIFm-6_D5drYxUNdEQDkUv7Coq8aUSy6xY4V_tjfg0&_nc_zt=23&_nc_ht=scontent.fpnh11-2.fna&_nc_gid=EpccNjH7ZgB36deaNFomwg&oh=00_AfKss_8RwRFcovvSLc7cs1aporKtZH_RZT3-niDaeb_hEQ&oe=6833E354",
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

        <p className="section-copy mb-12">
          មតិយោបល់ខាងក្រោមបង្ហាញពីរបៀបធ្វើការរបស់ខ្ញុំ ទាំងការយកចិត្តទុកដាក់លើ
          លទ្ធផល ភាពច្បាស់លាស់ និងការទំនាក់ទំនងជាមួយក្រុម។
        </p>

        <div className="max-w-5xl mx-auto">
          <div className="surface-panel relative overflow-hidden p-4 md:p-6">
            {/* Navigation Buttons */}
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

            {/* Testimonial Cards */}
            <div className="overflow-hidden py-8 md:py-10">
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
