
export interface Station {
  id: number;
  name: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  busLines: string[];
  facilities: string[];
  crowdLevel: string;
  nextArrival: string;
}
