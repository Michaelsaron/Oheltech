
import { ArrowDownToLine, UserPlus, Calendar, Bus, CreditCard } from "lucide-react";

const steps = [
  {
    icon: <UserPlus className="h-12 w-12 text-white" />,
    title: "Register",
    description: "Sign up through our registration platform, providing your work location and home address."
  },
  {
    icon: <MapPin className="h-12 w-12 text-white" />,
    title: "Find Your Station",
    description: "Browse our nationwide network to locate your nearest pickup and drop-off stations."
  },
  {
    icon: <Calendar className="h-12 w-12 text-white" />,
    title: "Choose Your Plan",
    description: "Select from our monthly subscription plans with registration windows twice each month."
  },
  {
    icon: <CreditCard className="h-12 w-12 text-white" />,
    title: "Payment",
    description: "Set up your monthly payment method for hassle-free automatic subscription renewal."
  },
  {
    icon: <Bus className="h-12 w-12 text-white" />,
    title: "Start Commuting",
    description: "Begin your sustainable commuting journey to and from work on our electric bus fleet."
  }
];

import { MapPin } from "lucide-react";

const HowItWorks = () => {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Getting started with EcoCommuteConnect is simple. Follow these steps to transform your daily commute.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute left-1/2 top-12 bottom-12 w-1 bg-gradient-to-b from-eco-400 to-sky-500 transform -translate-x-1/2"></div>
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className={`flex flex-col md:flex-row ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} items-center gap-8`}>
                  <div className="md:w-1/2 flex justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center shadow-lg">
                        {step.icon}
                      </div>
                      <div className="hidden md:block absolute top-1/2 transform -translate-y-1/2 w-8 h-2 bg-eco-500
                        ${index % 2 === 1 ? 'left-full' : 'right-full'}"></div>
                    </div>
                  </div>
                  <div className="md:w-1/2 text-center md:text-left">
                    <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
