
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import { ArrowRight, Bus, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        <Features />
        
        <section className="py-16 bg-[#001D3D]">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#001D3D] border border-[#FAE01B]/20 rounded-xl p-6 hover:border-[#FAE01B]/40 transition-colors">
                <div className="h-12 w-12 rounded-full bg-[#FAE01B]/10 flex items-center justify-center mb-4">
                  <Bus className="h-6 w-6 text-[#FAE01B]" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">View Schedule</h3>
                <p className="text-white/70 mb-4">
                  Check our comprehensive morning and evening bus schedules to plan your commute efficiently.
                </p>
                <Link to="/schedule">
                  <Button variant="link" className="p-0 text-[#FAE01B] hover:text-[#FAE01B]/80">
                    See Schedule <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              
              <div className="bg-[#001D3D] border border-[#FAE01B]/20 rounded-xl p-6 hover:border-[#FAE01B]/40 transition-colors">
                <div className="h-12 w-12 rounded-full bg-[#FAE01B]/10 flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-[#FAE01B]" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">Find Stations</h3>
                <p className="text-white/70 mb-4">
                  Discover our nationwide network of bus stations and find the most convenient pickup points.
                </p>
                <Link to="/map">
                  <Button variant="link" className="p-0 text-[#FAE01B] hover:text-[#FAE01B]/80">
                    View Map <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              
              <div className="bg-[#001D3D] border border-[#FAE01B]/20 rounded-xl p-6 hover:border-[#FAE01B]/40 transition-colors">
                <div className="h-12 w-12 rounded-full bg-[#FAE01B]/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-[#FAE01B]" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">Connect with Peers</h3>
                <p className="text-white/70 mb-4">
                  Chat with your fellow commuters to coordinate rides, share updates, or simply make new friends.
                </p>
                <Link to="/chat">
                  <Button variant="link" className="p-0 text-[#FAE01B] hover:text-[#FAE01B]/80">
                    Start Chatting <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        <HowItWorks />
        
        <section className="py-16 bg-[#001D3D]">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4 text-white">Ready to Transform Your Commute?</h2>
              <p className="text-white/70 mb-8">
                Join thousands of government and corporate workers who've already switched to our eco-friendly commuting solution.
              </p>
              <Link to="/register">
                <Button size="lg" className="bg-[#FAE01B] text-[#001D3D] hover:bg-[#FAE01B]/90">
                  Register Now
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
