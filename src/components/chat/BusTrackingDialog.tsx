import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Navigation, Map, Route, Award, Medal, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import GoogleMapView from '../map/GoogleMapView';

// Mock data array for simulating different bus locations
const mockBusLocations = [
  {
    id: "BUS-42",
    location: { lat: 9.0215, lng: 38.7578 },
    route: "Mexico - Bole",
    estimatedArrival: "5 mins",
    currentStop: "Atlas Hotel",
    nextStop: "Bole Medhanealem",
    distanceToUser: "1.2 km",
    speed: "40 km/h",
    passengerCount: "32/45",
    nextStops: [
      { name: "Bole Medhanealem", eta: "5 mins" },
      { name: "Bole Airport", eta: "12 mins" },
      { name: "Final Stop", eta: "20 mins" }
    ]
  },
  {
    id: "BUS-42",
    location: { lat: 9.0220, lng: 38.7585 },
    route: "Mexico - Bole",
    estimatedArrival: "3 mins",
    currentStop: "Bole Medhanealem",
    nextStop: "Bole Airport",
  },
  {
    id: "BUS-42",
    location: { lat: 9.0225, lng: 38.7590 },
    route: "Mexico - Bole",
    estimatedArrival: "1 min",
    currentStop: "Bole Airport",
    nextStop: "Final Stop",
  }
];

// Mock achievements data
const mockAchievements = [
  {
    id: "subscriber",
    title: "Early Subscriber",
    description: "Get 5% discount for 3-month subscription",
    icon: Badge,
    unlocked: false,
    discount: "5%"
  },
  {
    id: "regular-rider",
    title: "Regular Rider",
    description: "Used the bus service 10 times",
    icon: Star,
    unlocked: true
  },
  {
    id: "eco-warrior",
    title: "Eco Warrior",
    description: "Saved 50kg of CO2 by using public transport",
    icon: Award,
    unlocked: true
  }
];

const BusTrackingDialog = ({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) => {
  const [isNearby, setIsNearby] = useState(true);
  const [busLocation, setBusLocation] = useState(mockBusLocations[0]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // Get user's location
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          toast({
            title: "Location Error",
            description: "Unable to get your current location",
            variant: "destructive"
          });
        }
      );
    }
  }, []);

  const handleRefreshLocation = () => {
    // Simulate updating location by cycling through mock locations
    const currentIndex = mockBusLocations.findIndex(loc => loc.currentStop === busLocation.currentStop);
    const nextIndex = (currentIndex + 1) % mockBusLocations.length;
    setBusLocation(mockBusLocations[nextIndex]);
    setIsNearby(nextIndex === mockBusLocations.length - 1);
    toast({
      title: "Location Updated",
      description: `Bus is now at ${mockBusLocations[nextIndex].currentStop}`,
    });
  };

  const handleGetDirections = () => {
    // Open in Google Maps with the current bus location
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${busLocation.location.lat},${busLocation.location.lng}&travelmode=walking`;
    window.open(mapsUrl, '_blank');
    toast({
      title: "Directions Opened",
      description: "Google Maps navigation started",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Track Your Bus
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-4 border rounded-lg bg-gray-50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline">Bus {busLocation.id}</Badge>
                <Badge variant="secondary">{busLocation.route}</Badge>
              </div>
              <Badge variant={isNearby ? "secondary" : "outline"}>
                {busLocation.estimatedArrival}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="text-sm space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-gray-600">Current Stop:</span>
                  {busLocation.currentStop}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-gray-600">Next Stop:</span>
                  {busLocation.nextStop}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-gray-600">Distance:</span>
                  {busLocation.distanceToUser}
                </p>
              </div>
              <div className="text-sm space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-gray-600">Speed:</span>
                  {busLocation.speed}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-gray-600">Passengers:</span>
                  {busLocation.passengerCount}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm font-medium mb-2">Upcoming Stops:</p>
              <div className="space-y-2">
                {busLocation.nextStops.map((stop, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span>{stop.name}</span>
                    <Badge variant="outline">{stop.eta}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-[300px] bg-sky-50 rounded-lg border overflow-hidden">
            <GoogleMapView 
              center={busLocation.location}
              markers={[
                {
                  position: busLocation.location,
                  title: `Bus ${busLocation.id}`,
                },
                ...(userLocation ? [{
                  position: userLocation,
                  title: "Your Location",
                }] : []),
              ]}
            />
          </div>
          
          <div className="p-4 border rounded-lg bg-gray-50">
            <h3 className="text-sm font-medium mb-3">Special Offers & Achievements</h3>
            <div className="grid grid-cols-3 gap-3">
              {mockAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-3 rounded-lg text-center ${
                    achievement.unlocked
                      ? 'bg-white border-2 border-sky-200'
                      : achievement.id === 'subscriber'
                      ? 'bg-white border-2 border-dashed border-sky-300 hover:border-sky-400 cursor-pointer'
                      : 'bg-gray-100 opacity-50'
                  }`}
                >
                  {achievement.unlocked ? (
                    <achievement.icon className="h-6 w-6 mx-auto mb-2 text-sky-600" />
                  ) : achievement.id === 'subscriber' ? (
                    <achievement.icon className="h-6 w-6 mx-auto mb-2 text-sky-500" />
                  ) : (
                    <achievement.icon className="h-6 w-6 mx-auto mb-2 text-gray-400" />
                  )}
                  <p className="text-sm font-medium">{achievement.title}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {achievement.description}
                  </p>
                  {achievement.discount && (
                    <span className="inline-block mt-2 px-2 py-1 bg-sky-100 text-sky-700 text-xs rounded-full">
                      Save {achievement.discount}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <Button variant="outline" onClick={handleRefreshLocation}>
              <Map className="mr-2 h-4 w-4" />
              Refresh Location
            </Button>
            <Button 
              variant="default" 
              className="bg-sky-600 hover:bg-sky-700"
              onClick={handleGetDirections}
            >
              <Route className="mr-2 h-4 w-4" />
              Get Directions
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BusTrackingDialog;
