
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StationsMap from "@/components/map/StationsMap";

const StationsMapPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50">
        <div className="py-8 bg-sky-700">
          <div className="container">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-white mb-4">
                Addis Ababa Transit Stations
              </h1>
              <p className="text-white/90">
                Explore our network of bus and transit stations across Addis Ababa. Find information about routes, facilities, and real-time updates for your daily commute across Ethiopia's capital city.
              </p>
            </div>
          </div>
        </div>
        <StationsMap />
      </main>
      
      <Footer />
    </div>
  );
};

export default StationsMapPage;
