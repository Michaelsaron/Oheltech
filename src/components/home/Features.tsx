
import { Bus, MessageCircle, Clock, CreditCard, MapPin, Leaf } from "lucide-react";

const features = [
  {
    icon: <Bus className="h-10 w-10 text-eco-600" />,
    title: "Electric Bus Fleet",
    description: "Our modern fleet of electric buses provides a comfortable and eco-friendly commuting experience."
  },
  {
    icon: <MessageCircle className="h-10 w-10 text-eco-600" />,
    title: "Connect with Peers",
    description: "Chat with other commuters on your route to build community and make your journey more enjoyable."
  },
  {
    icon: <Clock className="h-10 w-10 text-eco-600" />,
    title: "Reliable Schedule",
    description: "Morning pickup and evening return schedules tailored to government and corporate working hours."
  },
  {
    icon: <CreditCard className="h-10 w-10 text-eco-600" />,
    title: "Monthly Subscription",
    description: "Simple monthly payment with registration periods twice each month for your convenience."
  },
  {
    icon: <MapPin className="h-10 w-10 text-eco-600" />,
    title: "Nationwide Stations",
    description: "Extensive network of stations across the country with interactive map to find your nearest stop."
  },
  {
    icon: <Leaf className="h-10 w-10 text-eco-600" />,
    title: "Eco-Friendly",
    description: "Reduce your carbon footprint by choosing shared electric transportation over individual commuting."
  }
];

const Features = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide an integrated commuting solution designed specifically for government and corporate workers, combining convenience, sustainability, and community.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
