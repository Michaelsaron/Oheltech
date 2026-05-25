
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Station } from "./types";
import StationCard from "./StationCard";

interface StationsListProps {
  stations: Station[];
  selectedStation: Station | null;
  onStationSelect: (station: Station) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedRegion: string;
  onRegionChange: (value: string) => void;
  activeTab: string;
}

const StationsList = ({
  stations,
  selectedStation,
  onStationSelect,
  searchQuery,
  onSearchChange,
  selectedRegion,
  onRegionChange,
  activeTab,
}: StationsListProps) => {
  return (
    <>
      {activeTab === "browse" ? (
        <div className="space-y-4">
          <Select value={selectedRegion} onValueChange={onRegionChange}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by region" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Areas in Addis</SelectLabel>
                <SelectItem value="all">All Areas</SelectItem>
                <SelectItem value="central">Central Addis</SelectItem>
                <SelectItem value="bole">Bole</SelectItem>
                <SelectItem value="merkato">Merkato</SelectItem>
                <SelectItem value="piassa">Piassa</SelectItem>
                <SelectItem value="megenagna">Megenagna</SelectItem>
                <SelectItem value="kirkos">Kirkos</SelectItem>
                <SelectItem value="kazanchis">Kazanchis</SelectItem>
                <SelectItem value="arada">Arada</SelectItem>
                <SelectItem value="cmc">CMC</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      ) : (
        <div className="flex relative">
          <Input 
            placeholder="Search stations..." 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pr-10"
          />
          <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>
      )}

      <div className="mt-4">
        <h3 className="font-medium text-sm text-gray-500 mb-2">
          {activeTab === "browse" 
            ? `Stations in ${selectedRegion === 'all' ? 'All Areas' : selectedRegion}`
            : `Results (${stations.length})`
          }
        </h3>
        <div className="max-h-[400px] overflow-y-auto space-y-3 pr-2">
          {stations.map(station => (
            <StationCard
              key={station.id}
              station={station}
              isSelected={selectedStation?.id === station.id}
              onClick={onStationSelect}
            />
          ))}
          
          {stations.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No stations found for your search criteria
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StationsList;
