
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { MapPin, Navigation } from "lucide-react";
import { Station } from "./types";

interface MapVisualizationProps {
  stations: Station[];
  selectedStation: Station | null;
  onStationSelect: (station: Station) => void;
}

const MapVisualization = ({ stations, selectedStation, onStationSelect }: MapVisualizationProps) => {
  return (
    <div className="h-[450px] relative border rounded-md overflow-hidden">
      <div className="absolute inset-0 bg-gray-100 p-4">
        <div className="relative h-full w-full bg-sky-50 rounded-lg border border-sky-200 overflow-hidden">
          <div className="absolute inset-0 p-6">
            <div className="w-full h-full bg-white rounded-lg relative">
              <svg className="absolute inset-0" viewBox="0 0 400 300">
                <path d="M200,50 L250,100 L300,120 L350,200" className="stroke-gray-300 stroke-2 fill-none" />
                <path d="M50,150 L100,120 L150,100 L200,50 L240,30" className="stroke-gray-300 stroke-2 fill-none" />
                <path d="M200,50 L180,150 L200,250" className="stroke-gray-300 stroke-2 fill-none" />
                <path d="M100,120 L180,150 L300,120" className="stroke-gray-300 stroke-2 fill-none" />
                <path d="M50,220 L180,150" className="stroke-gray-300 stroke-2 fill-none" />
                <path d="M180,150 L240,220 L320,240" className="stroke-gray-300 stroke-2 fill-none" />
                <path d="M180,150 L120,200 L100,250" className="stroke-gray-300 stroke-2 fill-none" />
                <path d="M120,200 L240,220" className="stroke-gray-300 stroke-2 fill-none" />
                
                <path d="M50,150 L100,120 L150,100 L200,50 L240,30" className="stroke-sky-500 stroke-[3] fill-none route-path opacity-70" />
                <path d="M200,50 L180,150 L200,250" className="stroke-eco-600 stroke-[3] fill-none route-path opacity-70" />
                <path d="M100,120 L180,150 L300,120" className="stroke-amber-500 stroke-[3] fill-none route-path opacity-70" />
              </svg>
              
              {stations.map((station) => (
                <TooltipProvider key={station.id}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div 
                        className={`station-marker absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all ${
                          selectedStation?.id === station.id ? 'w-5 h-5 bg-sky-600 z-10' : 'bg-sky-500'
                        }`}
                        style={{
                          top: `${(station.coordinates.lat - 8.97) * 500 + 50}px`,
                          left: `${(station.coordinates.lng - 38.73) * 500 + 180}px`,
                        }}
                        onClick={() => onStationSelect(station)}
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-medium">{station.name}</p>
                      <p className="text-xs">{station.location}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
              
              <div className="absolute top-4 left-4 text-lg font-semibold text-gray-700">Addis Ababa</div>
              <div className="absolute bottom-4 right-4 text-xs text-gray-500 flex items-center">
                <MapPin className="h-3 w-3 mr-1" />
                <span>{stations.length} stations</span>
              </div>
              
              <div className="absolute top-4 right-4 h-12 w-12 bg-white rounded-full shadow-sm flex items-center justify-center">
                <Navigation className="h-6 w-6 text-sky-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapVisualization;
