
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bus, MapPin, ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <div className="relative inline-block">
              <Bus className="h-24 w-24 text-eco-600" />
              <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                ?
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Oops! Wrong Stop</h1>
          <p className="text-xl text-gray-600 mb-8">
            It looks like you've reached a station that doesn't exist on our route map.
          </p>
          <div className="space-y-4">
            <Link to="/">
              <Button className="w-full bg-eco-600 hover:bg-eco-700">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Return Home
              </Button>
            </Link>
            <Link to="/map">
              <Button variant="outline" className="w-full">
                <MapPin className="mr-2 h-4 w-4" />
                View Map of Stations
              </Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
