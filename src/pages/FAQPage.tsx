
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQPage = () => {
  const faqs = [
    {
      question: "How do I register for Oheltech's services?",
      answer: "You can register through our website by clicking the 'Register' button in the navigation bar. Fill in your details, including your preferred pickup and drop-off locations in Addis Ababa, and submit the form."
    },
    {
      question: "What areas in Addis Ababa do you cover?",
      answer: "We operate across major areas in Addis Ababa including Bole, Piassa, Merkato, CMC, Kazanchis, Megenagna, and surrounding neighborhoods. Check our stations map for detailed coverage information."
    },
    {
      question: "What are your service hours?",
      answer: "Our services run daily with scheduled morning and evening routes to accommodate typical work hours. Morning services start from 6:00 AM, and evening services run until 8:00 PM."
    },
    {
      question: "How can I view the bus schedule?",
      answer: "Visit our Schedule page to view all bus timings. You can filter by route, location, and time of day to find the most convenient option for your commute in Addis Ababa."
    },
    {
      question: "Is there a mobile app available?",
      answer: "Currently, our services are accessible through our web platform. We're developing a mobile app that will be available soon for both Android and iOS devices."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50">
        <div className="py-8 bg-blue-900">
          <div className="container">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-white mb-4">
                Frequently Asked Questions
              </h1>
              <p className="text-white/90">
                Find answers to common questions about our services in Addis Ababa.
              </p>
            </div>
          </div>
        </div>

        <div className="container py-12">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg border px-4">
                  <AccordionTrigger className="text-left hover:text-yellow-600">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-12 text-center">
              <p className="text-gray-600">
                Didn't find what you're looking for? 
                <a href="/contact" className="text-yellow-600 hover:text-yellow-700 ml-1">
                  Contact our support team
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FAQPage;
