import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { ApiValidationError, submitContact } from "@/lib/api";
import { PortfolioProfile } from "@/types/portfolio";

interface ContactSectionProps {
  profile: PortfolioProfile;
}

const ContactSection = ({ profile }: ContactSectionProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      await submitContact({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });

      toast({
        title: "សារត្រូវបានផ្ញើ!",
        description: "អរគុណសម្រាប់ការទំនាក់ទំនងមកខ្ញុំ។ ខ្ញុំនឹងឆ្លើយតបឱ្យបានឆាប់រហ័ស។",
      });

      setName("");
      setEmail("");
      setMessage("");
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
          title: "មិនអាចផ្ញើសារបានទេ",
          description: "សូមពិនិត្យការតភ្ជាប់ទៅ Laravel backend ហើយព្យាយាមម្តងទៀត។",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <Mail className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          ទំនាក់ទំនង
        </h2>

        <p className="section-copy mb-12">
          ប្រសិនបើអ្នកមានគម្រោង, opportunity ឬគំនិតដែលចង់សាកល្បង ខ្ញុំនឹងរីករាយ
          ក្នុងការស្តាប់ និងឆ្លើយតបវិញ។
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="surface-panel">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">ព័ត៌មានទំនាក់ទំនង</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-khmer-primary/10 dark:bg-khmer-secondary/20 p-2 rounded-full">
                      <Mail className="h-5 w-5 text-khmer-primary dark:text-khmer-secondary" />
                    </div>
                    <div>
                      <h4 className="font-medium">អ៊ីមែល</h4>
                      <p className="text-sm text-muted-foreground">
                        {profile.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="bg-khmer-primary/10 dark:bg-khmer-secondary/20 p-2 rounded-full">
                      <Phone className="h-5 w-5 text-khmer-primary dark:text-khmer-secondary" />
                    </div>
                    <div>
                      <h4 className="font-medium">ទូរស័ព្ទ</h4>
                      <p className="text-sm text-muted-foreground">
                        {profile.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="bg-khmer-primary/10 dark:bg-khmer-secondary/20 p-2 rounded-full">
                      <MapPin className="h-5 w-5 text-khmer-primary dark:text-khmer-secondary" />
                    </div>
                    <div>
                      <h4 className="font-medium">ទីតាំង</h4>
                      <p className="text-sm text-muted-foreground">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </div>

                {profile.map_embed_url && (
                  <div className="mt-6 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden h-48">
                    <iframe
                      title="Map Location"
                      src={profile.map_embed_url}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                    ></iframe>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <Card className="surface-panel">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">ផ្ញើសារមកខ្ញុំ</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">
                      ឈ្មោះ
                    </label>
                    <Input
                      id="name"
                      required
                      placeholder="សូមបញ្ចូលឈ្មោះរបស់អ្នក"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-destructive">{errors.name[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      អ៊ីមែល
                    </label>
                    <Input
                      id="email"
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

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      សារ
                    </label>
                    <Textarea
                      id="message"
                      required
                      placeholder="សរសេរសាររបស់អ្នកនៅទីនេះ..."
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-destructive">{errors.message[0]}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-khmer-primary to-khmer-secondary text-white shadow-lg shadow-khmer-primary/20 hover:shadow-xl hover:shadow-khmer-primary/25"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "កំពុងផ្ញើ..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" /> ផ្ញើសារ
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
