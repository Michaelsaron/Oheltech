
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const images = [
  {
    url: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80",
    alt: "Modern electric bus for sustainable transport"
  },
  {
    url: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
    alt: "City bus on urban route"
  },
  {
    url: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=800&q=80",
    alt: "Electric bus at station"
  },
  {
    url: "https://images.unsplash.com/photo-1599689019338-50deb475f380?w=800&q=80",
    alt: "Modern public transportation"
  }
];

const Hero = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://sl.bing.net/brExcSG9JW84A/0.jpg"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#001D3D]/80" />
      </div>

      <div className="relative z-10 container py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <p className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#FAE01B] mb-6">
              መሰለፍ ቀረ
            </p>
            <h1 className="text-lg md:text-xl text-white/90 mb-8">
              Sustainable Commuting for Government Workers
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/register">
                <Button size="lg" className="bg-[#FAE01B] text-[#001D3D] hover:bg-[#FAE01B]/90">
                  Register Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/map">
                <Button size="lg" variant="outline" className="border-[#FAE01B] text-[#FAE01B] hover:bg-[#FAE01B]/20">
                  View Stations
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <Carousel className="w-full max-w-xl mx-auto">
              <CarouselContent>
                {images.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2 bg-[#FAE01B] text-[#001D3D] hover:bg-[#FAE01B]/90" />
              <CarouselNext className="right-2 bg-[#FAE01B] text-[#001D3D] hover:bg-[#FAE01B]/90" />
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
