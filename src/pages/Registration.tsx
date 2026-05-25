
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RegistrationForm from "@/components/registration/RegistrationForm";

const Registration = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50">
        <div className="container">
          <RegistrationForm />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Registration;
