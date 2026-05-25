
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatInterface from "@/components/chat/ChatInterface";

const ChatPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50">
        <div className="py-8 gradient-bg">
          <div className="container">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-white mb-4">
                Commuter Chat
              </h1>
              <p className="text-white/90">
                Connect with your fellow commuters to share updates, coordinate meetups, or just make your journey more enjoyable.
              </p>
            </div>
          </div>
        </div>
        <ChatInterface />
      </main>
      
      <Footer />
    </div>
  );
};

export default ChatPage;
