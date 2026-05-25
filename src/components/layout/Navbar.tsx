
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bus, Info, Phone, MapPin, Calendar, MessageSquare, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Bus className="h-6 w-6 text-eco-600" />
          <span className="font-bold text-xl">Oheltech</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium hover:text-eco-600 transition-colors">
            Home
          </Link>
          <Link to="/map" className="text-sm font-medium hover:text-eco-600 transition-colors">
            Stations
          </Link>
          <Link to="/schedule" className="text-sm font-medium hover:text-eco-600 transition-colors">
            Schedule
          </Link>
          <Link to="/chat" className="text-sm font-medium hover:text-eco-600 transition-colors">
            Chat Support
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-eco-600 transition-colors">
            About Us
          </Link>
          <Link to="/faq" className="text-sm font-medium hover:text-eco-600 transition-colors">
            FAQ
          </Link>
          <Link to="/contact" className="text-sm font-medium hover:text-eco-600 transition-colors">
            Contact
          </Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <Link to="/register" className="hidden md:block">
            <Button variant="outline" size="sm">Register</Button>
          </Link>
          <Link to="/login" className="hidden md:block">
            <Button size="sm" className="bg-eco-600 hover:bg-eco-700">Login</Button>
          </Link>
       
          <Button variant="ghost" size="icon" onClick={toggleMobileMenu} className="md:hidden">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b">
          <div className="container py-4 space-y-3">
            <Link to="/" className="block py-2 text-sm font-medium hover:text-eco-600" onClick={toggleMobileMenu}>
              Home
            </Link>
            <Link to="/map" className="block py-2 text-sm font-medium hover:text-eco-600" onClick={toggleMobileMenu}>
              Stations
            </Link>
            <Link to="/schedule" className="block py-2 text-sm font-medium hover:text-eco-600" onClick={toggleMobileMenu}>
              Schedule
            </Link>
            <Link to="/chat" className="block py-2 text-sm font-medium hover:text-eco-600" onClick={toggleMobileMenu}>
              Chat Support
            </Link>
            <Link to="/about" className="block py-2 text-sm font-medium hover:text-eco-600" onClick={toggleMobileMenu}>
              About Us
            </Link>
            <Link to="/faq" className="block py-2 text-sm font-medium hover:text-eco-600" onClick={toggleMobileMenu}>
              FAQ
            </Link>
            <Link to="/contact" className="block py-2 text-sm font-medium hover:text-eco-600" onClick={toggleMobileMenu}>
              Contact
            </Link>
            <div className="pt-3 flex flex-col gap-3 border-t">
              <Link to="/register" onClick={toggleMobileMenu}>
                <Button variant="outline" className="w-full">Register</Button>
              </Link>
              <Link to="/logout" onClick={toggleMobileMenu}>
                <Button className="w-full bg-eco-600 hover:bg-eco-700">Logout</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
