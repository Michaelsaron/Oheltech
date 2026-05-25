
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Leaf } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50">
        <div className="py-8 bg-yellow-600">
          <div className="container">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-white mb-4">
                About Oheltech
              </h1>
              <p className="text-white/90">
                Leading the way in eco-friendly transportation solutions across Addis Ababa.
              </p>
            </div>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Our Community</h3>
                <p className="text-gray-600">
                  Serving thousands of commuters daily across Addis Ababa with reliable transportation solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-blue-900" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                <p className="text-gray-600">
                  To provide efficient, sustainable, and affordable transportation for all Addis Ababa residents.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
                <p className="text-gray-600">
                  Committed to reducing carbon emissions and promoting eco-friendly transportation in Ethiopia.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Our Story</h2>
            <p className="text-gray-600 mb-6">
              Founded in Addis Ababa, Oheltech emerged from a vision to transform urban commuting in Ethiopia's capital. 
              We recognized the challenges faced by government and corporate workers in their daily commute and set out to create 
              a solution that would make transportation more accessible, efficient, and environmentally friendly.
            </p>
            <p className="text-gray-600">
              Today, we're proud to serve thousands of commuters across Addis Ababa, connecting neighborhoods from Bole to 
              Piassa, and from Merkato to CMC. Our network of modern buses and strategic station locations ensures that 
              every commuter has access to reliable and comfortable transportation.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutPage;
