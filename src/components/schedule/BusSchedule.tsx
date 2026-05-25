import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowRight, Bus, Clock, Navigation } from "lucide-react";
import GoogleMapView from "../map/GoogleMapView";
import { Badge } from "@/components/ui/badge";

const morningRoutes = [
  { id: 101, departureStation: "Megenagna", arrivalStation: "Arat Kilo", departureTime: "07:00", arrivalTime: "07:45", stops: 4, busNumber: "M101", status: "on-time" },
  { id: 102, departureStation: "Kality", arrivalStation: "Mexico Square", departureTime: "07:15", arrivalTime: "08:00", stops: 5, busNumber: "M102", status: "delayed" },
  { id: 103, departureStation: "Piassa", arrivalStation: "Bole", departureTime: "07:30", arrivalTime: "08:15", stops: 3, busNumber: "M103", status: "on-time" },
  { id: 104, departureStation: "Ayat", arrivalStation: "Lideta", departureTime: "07:45", arrivalTime: "08:30", stops: 6, busNumber: "M104", status: "on-time" },
  { id: 105, departureStation: "CMC", arrivalStation: "Jemo", departureTime: "08:00", arrivalTime: "08:45", stops: 4, busNumber: "M105", status: "on-time" },
  { id: 106, departureStation: "Shiro Meda", arrivalStation: "Stadium", departureTime: "08:15", arrivalTime: "09:00", stops: 5, busNumber: "M106", status: "delayed" },
  { id: 107, departureStation: "Gerji", arrivalStation: "Kasanchis", departureTime: "08:30", arrivalTime: "09:15", stops: 3, busNumber: "M107", status: "on-time" }
];

const eveningRoutes = [
  { id: 201, departureStation: "Arat Kilo", arrivalStation: "Megenagna", departureTime: "17:00", arrivalTime: "17:45", stops: 4, busNumber: "E201", status: "on-time" },
  { id: 202, departureStation: "Mexico Square", arrivalStation: "Kality", departureTime: "17:15", arrivalTime: "18:00", stops: 5, busNumber: "E202", status: "on-time" },
  { id: 203, departureStation: "Bole", arrivalStation: "Piassa", departureTime: "17:30", arrivalTime: "18:15", stops: 3, busNumber: "E203", status: "delayed" },
  { id: 204, departureStation: "Lideta", arrivalStation: "Ayat", departureTime: "17:45", arrivalTime: "18:30", stops: 6, busNumber: "E204", status: "on-time" },
  { id: 205, departureStation: "Jemo", arrivalStation: "CMC", departureTime: "18:00", arrivalTime: "18:45", stops: 4, busNumber: "E205", status: "on-time" },
  { id: 206, departureStation: "Stadium", arrivalStation: "Shiro Meda", departureTime: "18:15", arrivalTime: "19:00", stops: 5, busNumber: "E206", status: "delayed" },
  { id: 207, departureStation: "Kasanchis", arrivalStation: "Gerji", departureTime: "18:30", arrivalTime: "19:15", stops: 3, busNumber: "E207", status: "on-time" }
];

interface RouteDetails {
  id: number;
  departureStation: string;
  arrivalStation: string;
  departureTime: string;
  arrivalTime: string;
  stops: number;
  busNumber: string;
  status: string;
}

const BusSchedule = () => {
  const [selectedDirection, setSelectedDirection] = useState("morning");
  const [filter, setFilter] = useState("all");
  const [selectedRoute, setSelectedRoute] = useState<RouteDetails | null>(null);
  const [showRouteDetails, setShowRouteDetails] = useState(false);

  const filteredRoutes = selectedDirection === "morning" 
    ? morningRoutes.filter(route => 
        filter === "all" || 
        route.arrivalStation.toLowerCase().includes(filter.toLowerCase()) ||
        route.departureStation.toLowerCase().includes(filter.toLowerCase()))
    : eveningRoutes.filter(route => 
        filter === "all" || 
        route.arrivalStation.toLowerCase().includes(filter.toLowerCase()) ||
        route.departureStation.toLowerCase().includes(filter.toLowerCase()));

  const handleRouteClick = (route: RouteDetails) => {
    setSelectedRoute(route);
    setShowRouteDetails(true);
  };

  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Addis Ababa Bus Schedule</CardTitle>
              <CardDescription>Daily schedules across the capital city</CardDescription>
            </div>
            <div className="w-full md:w-auto">
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Filter by area" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Areas</SelectItem>
                  <SelectItem value="bole">Bole</SelectItem>
                  <SelectItem value="mexico">Mexico Square</SelectItem>
                  <SelectItem value="kilo">Arat Kilo</SelectItem>
                  <SelectItem value="megenagna">Megenagna</SelectItem>
                  <SelectItem value="piassa">Piassa</SelectItem>
                  <SelectItem value="kality">Kality</SelectItem>
                  <SelectItem value="ayat">Ayat</SelectItem>
                  <SelectItem value="cmc">CMC</SelectItem>
                  <SelectItem value="stadium">Stadium</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedDirection} onValueChange={setSelectedDirection} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="morning" className="data-[state=active]:bg-eco-600 data-[state=active]:text-black">Morning Routes</TabsTrigger>
              <TabsTrigger value="evening" className="data-[state=active]:bg-eco-600 data-[state=active]:text-black">Evening Routes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="morning">
              <div className="rounded-md border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">From</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">To</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Arrival</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredRoutes.map((route) => (
                        <tr 
                          key={route.id} 
                          className="hover:bg-gray-50 cursor-pointer" 
                          onClick={() => handleRouteClick(route)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-eco-100 flex items-center justify-center">
                                <Bus className="h-4 w-4 text-eco-600" />
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">{route.busNumber}</div>
                                <div className="text-xs text-gray-500">{route.stops} stops</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.departureStation}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.arrivalStation}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.departureTime}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.arrivalTime}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                              ${route.status === 'on-time' ? 'bg-eco-100 text-eco-800' : 'bg-yellow-100 text-yellow-800'}`}>
                              {route.status === 'on-time' ? 'On time' : 'Delayed'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="evening">
              <div className="rounded-md border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">From</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">To</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Arrival</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredRoutes.map((route) => (
                        <tr key={route.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-sky-100 flex items-center justify-center">
                                <Bus className="h-4 w-4 text-sky-600" />
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">{route.busNumber}</div>
                                <div className="text-xs text-gray-500">{route.stops} stops</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.departureStation}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.arrivalStation}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.departureTime}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{route.arrivalTime}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                              ${route.status === 'on-time' ? 'bg-eco-100 text-eco-800' : 'bg-yellow-100 text-yellow-800'}`}>
                              {route.status === 'on-time' ? 'On time' : 'Delayed'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-center mt-6">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-2" />
              <span>Schedule updated every 10 minutes</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showRouteDetails} onOpenChange={setShowRouteDetails}>
        <DialogContent className="sm:max-w-[600px]">
          {selectedRoute && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5" />
                  Route Details
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="p-4 border rounded-lg bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Bus {selectedRoute.busNumber}</Badge>
                      <Badge variant="secondary">
                        {selectedRoute.departureStation} → {selectedRoute.arrivalStation}
                      </Badge>
                    </div>
                    <Badge variant={selectedRoute.status === 'on-time' ? "secondary" : "outline"}>
                      {selectedRoute.status}
                    </Badge>
                  </div>
                  
                  <div className="text-sm space-y-1">
                    <p className="flex items-center gap-2">
                      <span className="text-gray-600">Departure:</span>
                      {selectedRoute.departureTime}
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-gray-600">Arrival:</span>
                      {selectedRoute.arrivalTime}
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-gray-600">Stops:</span>
                      {selectedRoute.stops}
                    </p>
                  </div>
                </div>
                
                <div className="relative w-full h-[300px] bg-sky-50 rounded-lg border overflow-hidden">
                  <GoogleMapView 
                    center={{ lat: 9.0215, lng: 38.7578 }}
                    markers={[
                      {
                        position: { lat: 9.0215, lng: 38.7578 },
                        title: selectedRoute.departureStation,
                      },
                      {
                        position: { lat: 9.0315, lng: 38.7678 },
                        title: selectedRoute.arrivalStation,
                      },
                    ]}
                    zoom={12}
                  />
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BusSchedule;
