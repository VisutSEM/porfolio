
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "សារត្រូវបានផ្ញើ!",
        description: "អរគុណសម្រាប់ការទំនាក់ទំនងមកខ្ញុំ។ ខ្ញុំនឹងឆ្លើយតបឱ្យបានឆាប់រហ័ស។",
      });
      setName("");
      setEmail("");
      setMessage("");
      setIsSubmitting(false);
    }, 1000);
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
                        svisut123@gmail.com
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
                        +855 92 520 833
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
                        ភ្នំពេញ, កម្ពុជា
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden h-48">
                  <iframe
                    title="Map Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125323.40247464437!2d104.86030422959547!3d11.578312045673613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c010ee85ab525bb!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1682105283842!5m2!1sen!2skh"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <Card className="surface-panel">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">ផ្ញើសារមកខ្ញុំ</h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">
                      ឈ្មោះ
                    </label>
                    <Input
                      id="name"
                      placeholder="សូមបញ្ចូលឈ្មោះរបស់អ្នក"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      អ៊ីមែល
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      សារ
                    </label>
                    <Textarea
                      id="message"
                      placeholder="សរសេរសាររបស់អ្នកនៅទីនេះ..."
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  
                  <Button
                    className="w-full bg-gradient-to-r from-khmer-primary to-khmer-secondary text-white shadow-lg shadow-khmer-primary/20 hover:shadow-xl hover:shadow-khmer-primary/25"
                    onClick={handleSubmit}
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
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
