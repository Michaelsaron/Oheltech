import { Link } from "react-router-dom";
import { Bus, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t py-12">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Bus className="h-6 w-6 text-eco-600" />
            <span className="font-bold text-xl">Oheltech</span>
          </div>
          <p className="text-gray-500 text-sm">
            Eco-friendly commuting solution for government and corporate workers across Addis Ababa, Ethiopia.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-gray-500 hover:text-eco-600 text-sm">Home</Link>
            </li>
            <li>
              <Link to="/map" className="text-gray-500 hover:text-eco-600 text-sm">Stations Map</Link>
            </li>
            <li>
              <Link to="/schedule" className="text-gray-500 hover:text-eco-600 text-sm">Bus Schedule</Link>
            </li>
            <li>
              <Link to="/register" className="text-gray-500 hover:text-eco-600 text-sm">Register</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Resources</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/about" className="text-gray-500 hover:text-eco-600 text-sm">About Us</Link>
            </li>
            <li>
              <Link to="/faq" className="text-gray-500 hover:text-eco-600 text-sm">FAQ</Link>
            </li>
            <li>
              <Link to="/terms" className="text-gray-500 hover:text-eco-600 text-sm">Terms of Service</Link>
            </li>
            <li>
              <Link to="/privacy" className="text-gray-500 hover:text-eco-600 text-sm">Privacy Policy</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-eco-600" />
              <span className="text-gray-500 text-sm">+251 123 456 567</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-eco-600" />
              <span className="text-gray-500 text-sm">info@ohelride.com</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-eco-600" />
              <span className="text-gray-500 text-sm">Bole Road, Addis Ababa, Ethiopia</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mt-8 pt-8 border-t">
        <p className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Oheltech. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
