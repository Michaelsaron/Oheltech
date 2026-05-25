import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Route } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

import { Station } from "./types";
import StationsList from "./StationsList";
import MapVisualization from "./MapVisualization";

const ethiopianStations = [
  { 
    id: 1, 
    name: "Meskel Square", 
    location: "Central Addis", 
    coordinates: { lat: 9.0101, lng: 38.7612 },
    busLines: ["Blue Line", "Green Line"],
    facilities: ["Restrooms", "Ticket Office", "Waiting Area"],
    crowdLevel: "High",
    nextArrival: "5 min"
  },
  { 
    id: 2, 
    name: "Bole International Airport", 
    location: "Bole", 
    coordinates: { lat: 8.9806, lng: 38.7578 },
    busLines: ["Airport Express", "Blue Line"],
    facilities: ["Restrooms", "Information Desk", "Luggage Storage"],
    crowdLevel: "Medium",
    nextArrival: "12 min"
  },
  { 
    id: 3, 
    name: "Mexico Square", 
    location: "Mexico", 
    coordinates: { lat: 9.0067, lng: 38.7612 },
    busLines: ["Red Line", "Green Line"],
    facilities: ["Waiting Area", "Kiosk"],
    crowdLevel: "Medium",
    nextArrival: "3 min"
  },
  { 
    id: 4, 
    name: "Addis Ababa Stadium", 
    location: "Arat Kilo", 
    coordinates: { lat: 9.0277, lng: 38.7452 },
    busLines: ["Blue Line", "Stadium Express"],
    facilities: ["Restrooms", "Ticket Office"],
    crowdLevel: "High on match days",
    nextArrival: "8 min"
  },
  { 
    id: 5, 
    name: "Megenagna Hub", 
    location: "Megenagna", 
    coordinates: { lat: 9.0262, lng: 38.8010 },
    busLines: ["Blue Line", "Green Line", "Yellow Line"],
    facilities: ["Restrooms", "Food Court", "Information Desk"],
    crowdLevel: "High",
    nextArrival: "2 min"
  },
  { 
    id: 6, 
    name: "La Gare Terminal", 
    location: "Kirkos", 
    coordinates: { lat: 9.0092, lng: 38.7464 },
    busLines: ["Red Line", "Historic Route"],
    facilities: ["Waiting Area", "Coffee Shop"],
    crowdLevel: "Low",
    nextArrival: "15 min"
  },
  { 
    id: 7, 
    name: "Shola Market Station", 
    location: "Shola", 
    coordinates: { lat: 9.0334, lng: 38.8115 },
    busLines: ["Market Express", "Yellow Line"],
    facilities: ["Market Access", "Waiting Area"],
    crowdLevel: "High on market days",
    nextArrival: "7 min"
  },
  { 
    id: 8, 
    name: "Merkato Bus Terminal", 
    location: "Merkato", 
    coordinates: { lat: 9.0347, lng: 38.7369 },
    busLines: ["Merkato Loop", "Red Line", "Blue Line"],
    facilities: ["Restrooms", "Information Desk", "Food Vendors"],
    crowdLevel: "Very High",
    nextArrival: "1 min"
  },
  { 
    id: 9, 
    name: "Piassa Station", 
    location: "Piassa", 
    coordinates: { lat: 9.0356, lng: 38.7515 },
    busLines: ["Historic Route", "Yellow Line"],
    facilities: ["Tourist Information", "Ticket Office"],
    crowdLevel: "Medium",
    nextArrival: "10 min"
  },
  { 
    id: 10, 
    name: "CMC Terminal", 
    location: "CMC", 
    coordinates: { lat: 9.0440, lng: 38.8345 },
    busLines: ["Blue Line", "Residential Express"],
    facilities: ["Parking", "Waiting Area"],
    crowdLevel: "Low",
    nextArrival: "20 min"
  },
  { 
    id: 11, 
    name: "Kazanchis Transit Hub", 
    location: "Kazanchis", 
    coordinates: { lat: 9.0175, lng: 38.7698 },
    busLines: ["Business District Express", "Red Line"],
    facilities: ["Executive Lounge", "Coffee Shop"],
    crowdLevel: "Medium",
    nextArrival: "6 min"
  },
  { 
    id: 12, 
    name: "Unity Park Station", 
    location: "Arada", 
    coordinates: { lat: 9.0340, lng: 38.7588 },
    busLines: ["Tourist Route", "Green Line"],
    facilities: ["Tourist Information", "Park Access"],
    crowdLevel: "Medium",
    nextArrival: "9 min"
  }
];

const StationsMap = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filteredStations, setFilteredStations] = useState(ethiopianStations);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [activeTab, setActiveTab] = useState("browse");
  const { toast } = useToast();

  useEffect(() => {
    let result = ethiopianStations;
    
    if (selectedRegion && selectedRegion !== "all") {
      result = result.filter(station => 
        station.location.toLowerCase().includes(selectedRegion.toLowerCase())
      );
    }
    
    if (searchQuery) {
      result = result.filter(station => 
        station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        station.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredStations(result);
  }, [selectedRegion, searchQuery]);

  const handleStationClick = (station: Station) => {
    setSelectedStation(station);
    toast({
      title: "Station Selected",
      description: `You selected ${station.name}`,
    });
  };

  const handleGetDirections = () => {
    if (!selectedStation) return;
    
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${selectedStation.coordinates.lat},${selectedStation.coordinates.lng}&travelmode=walking`;
    window.open(mapsUrl, '_blank');
    toast({
      title: "Directions Opened",
      description: "Google Maps navigation started",
    });
  };

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="border-sky-200">
            <CardHeader className="bg-sky-500 text-white">
              <CardTitle>Addis Ababa Stations</CardTitle>
              <CardDescription className="text-white/90">Browse our network of stations across the capital</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="browse">Browse</TabsTrigger>
                  <TabsTrigger value="search">Search</TabsTrigger>
                </TabsList>
                <TabsContent value="browse" className="space-y-4 pt-4">
                  <StationsList
                    stations={filteredStations}
                    selectedStation={selectedStation}
                    onStationSelect={handleStationClick}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedRegion={selectedRegion}
                    onRegionChange={setSelectedRegion}
                    activeTab={activeTab}
                  />
                </TabsContent>
                <TabsContent value="search" className="space-y-4 pt-4">
                  <StationsList
                    stations={filteredStations}
                    selectedStation={selectedStation}
                    onStationSelect={handleStationClick}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedRegion={selectedRegion}
                    onRegionChange={setSelectedRegion}
                    activeTab={activeTab}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardContent className="p-0">
                <MapVisualization
                  stations={filteredStations}
                  selectedStation={selectedStation}
                  onStationSelect={handleStationClick}
                />
              </CardContent>
            </Card>
            
            {selectedStation && (
              <Card className="border-sky-200 shadow-sm">
                <CardHeader className="bg-sky-500 text-white pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{selectedStation.name}</CardTitle>
                      <CardDescription className="text-white/90">{selectedStation.location}</CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-white/20 text-white border-white/40">
                      {selectedStation.crowdLevel}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700">Bus Lines</h4>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedStation.busLines.map((line, i) => (
                          <Badge key={i} variant="secondary">{line}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700">Facilities</h4>
                      <ul className="mt-2 list-disc list-inside text-sm text-gray-600">
                        {selectedStation.facilities.map((facility, i) => (
                          <li key={i}>{facility}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="font-medium">Next arrival: </span>
                      <span className="ml-1">{selectedStation.nextArrival}</span>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-sky-600 hover:bg-sky-700"
                      onClick={handleGetDirections}
                    >
                      <Route className="h-4 w-4 mr-1.5" />
                      Get Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationsMap;
