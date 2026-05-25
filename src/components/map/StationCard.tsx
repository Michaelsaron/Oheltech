
import { MapPin, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Station } from "./types";

interface StationCardProps {
  station: Station;
  isSelected: boolean;
  onClick: (station: Station) => void;
}

const StationCard = ({ station, isSelected, onClick }: StationCardProps) => {
  return (
    <div 
      className={`flex items-start p-3 rounded-lg border hover:bg-gray-50 cursor-pointer ${
        isSelected ? 'bg-sky-50 border-sky-200' : 'bg-white'
      }`}
      onClick={() => onClick(station)}
    >
      <div className="mr-3 mt-1">
        <div className="h-8 w-8 rounded-full bg-sky-100 flex items-center justify-center">
          <MapPin className="h-4 w-4 text-sky-600" />
        </div>
      </div>
      <div>
        <div className="flex items-center">
          <h4 className="font-medium">{station.name}</h4>
          <Badge variant="outline" className="ml-2 text-xs">{station.crowdLevel}</Badge>
        </div>
        <p className="text-sm text-gray-600">{station.location}</p>
        <div className="flex items-center mt-1 text-xs text-gray-500">
          <Clock className="h-3 w-3 mr-1" />
          <span>Next bus: {station.nextArrival}</span>
        </div>
      </div>
    </div>
  );
};

export default StationCard;
