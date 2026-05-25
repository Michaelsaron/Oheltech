import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar } from "@/components/ui/avatar";
import { Send, Users, UserPlus, Navigation } from "lucide-react";
import BusTrackingDialog from "./BusTrackingDialog";

// Mock data for chats with Ethiopian names
const mockUsers = [
  { id: "1", name: "Abebe Kebede", avatar: "AK", status: "online", message: "Mexico አካባቢ ላይ ነኝ" },
  { id: "2", name: "Tigist Alemu", avatar: "TA", status: "online", message: "አመሰግናለሁ ስለ መረጃው" },
  { id: "4", name: "Bethlehem Haile", avatar: "BH", status: "online", message: "5 ደቂቃ ዘግይቻለሁ" },
  { id: "5", name: "Dawit Mengistu", avatar: "DM", status: "offline", message: "ትራፊኩ እንዴት ነው ዛሬ?" },
];

const mockMessages = [
  { id: 1, sender: "Abebe Kebede", content: "ሰላም ሰዎች፣ ባሱ የት ደርሷል?", timestamp: "8:02 AM", isSelf: false },
  { id: 2, sender: "You", content: "አሁን መክሲኮ ነው። 5 ደቂቃ ይቀረዋል።", timestamp: "8:05 AM", isSelf: true },
  { id: 3, sender: "Tigist Alemu", content: "ዛሬ ትራፊክ ብዙ ነው 😅", timestamp: "8:07 AM", isSelf: false },
  { id: 4, sender: "Abebe Kebede", content: "እባካችሁ ሲደርስ ንገሩኝ", timestamp: "8:10 AM", isSelf: false },
  { id: 5, sender: "You", content: "እሺ፣ አመሰግናለሁ።", timestamp: "8:12 AM", isSelf: true },
];

const ChatInterface = () => {
  const [message, setMessage] = useState('');
  const [activeChat, setActiveChat] = useState('group');
  const [messages, setMessages] = useState(mockMessages);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);

  const handleSendMessage = () => {
    if (message.trim() === '') return;
    
    const newMessage = {
      id: messages.length + 1,
      sender: 'You',
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSelf: true,
    };
    
    setMessages([...messages, newMessage]);
    setMessage('');
  };

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="h-full">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Contacts
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="px-4 pb-2">
                <Tabs defaultValue="all">
                  <TabsList className="w-full grid grid-cols-2">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="online">Online</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              
              <div className="mt-2 space-y-1 max-h-[500px] overflow-y-auto">
                <div 
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 ${activeChat === 'group' ? 'bg-gray-50' : ''}`}
                  onClick={() => setActiveChat('group')}
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10 bg-eco-600 text-white">
                      <Users className="h-5 w-5" />
                    </Avatar>
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">Morning Bus Group</p>
                    <p className="text-xs text-gray-500 truncate">16 members</p>
                  </div>
                </div>
                
                {mockUsers.map(user => (
                  <div 
                    key={user.id} 
                    className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 ${activeChat === user.id ? 'bg-gray-50' : ''}`}
                    onClick={() => setActiveChat(user.id)}
                  >
                    <div className="relative">
                      <Avatar className="h-10 w-10 bg-sky-600 text-white">
                        {user.avatar}
                      </Avatar>
                      <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full ${user.status === 'online' ? 'bg-green-500' : 'bg-gray-300'} border-2 border-white`}></span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{user.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user.message}</p>
                    </div>
                  </div>
                ))}
                
                <div className="flex items-center justify-center p-4">
                  <Button variant="outline" size="sm" className="w-full">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Invite Contacts
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-3">
          <Card className="h-full flex flex-col">
            <CardHeader className="pb-4 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Avatar className={`h-10 w-10 ${activeChat === 'group' ? 'bg-eco-600' : 'bg-sky-600'} text-white mr-3`}>
                    {activeChat === 'group' ? <Users className="h-5 w-5" /> : mockUsers.find(u => u.id === activeChat)?.avatar || 'U'}
                  </Avatar>
                  <div>
                    <CardTitle className="text-xl">
                      {activeChat === 'group' ? 'Morning Bus Group' : mockUsers.find(u => u.id === activeChat)?.name || 'Chat'}
                    </CardTitle>
                    <p className="text-xs text-gray-500">
                      {activeChat === 'group' ? 'Bus route #42 - Central Station to Government Complex' : 'Direct message'}
                    </p>
                  </div>
                </div>
                
                {activeChat === 'group' && (
                  <Button 
                    variant="outline"
                    className="gap-2"
                    onClick={() => setIsTrackingOpen(true)}
                  >
                    <Navigation className="h-4 w-4" />
                    Track Bus
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.isSelf ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] chat-bubble ${msg.isSelf ? 'chat-bubble-sender' : 'chat-bubble-receiver'}`}>
                      {!msg.isSelf && <p className="text-xs font-medium mb-1">{msg.sender}</p>}
                      <p>{msg.content}</p>
                      <p className="text-xs opacity-70 mt-1 text-right">{msg.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <div className="flex w-full gap-2">
                <Input 
                  placeholder="Type a message..." 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button onClick={handleSendMessage} className="bg-eco-600 hover:bg-eco-700">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
      
      <BusTrackingDialog 
        open={isTrackingOpen} 
        onOpenChange={setIsTrackingOpen} 
      />
    </div>
  );
};

export default ChatInterface;
