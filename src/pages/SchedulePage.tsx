
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BusSchedule from "@/components/schedule/BusSchedule";

const SchedulePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50">
        <div className="py-8 bg-sky-700">
          <div className="container">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-white mb-4">
                Addis Ababa Bus Schedule
              </h1>
              <p className="text-white/90">
                View our morning and evening bus schedules for your daily commute across Addis Ababa city.
              </p>
            </div>
          </div>
        </div>
        <BusSchedule />
      </main>
      
      <Footer />
    </div>
  );
};

export default SchedulePage;
