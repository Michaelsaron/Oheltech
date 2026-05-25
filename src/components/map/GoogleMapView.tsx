
import { useEffect, useRef } from 'react';

// Define interface for component props
interface GoogleMapViewProps {
  center: { lat: number; lng: number };
  zoom?: number;
  markers?: Array<{
    position: { lat: number; lng: number };
    title: string;
  }>;
}

declare const google: any;
declare global {
  interface Window {
    google: any;
  }
}

const GoogleMapView = ({ center, zoom = 14, markers = [] }: GoogleMapViewProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    const initMap = () => {
      if (!mapRef.current) return;

      mapInstanceRef.current = new google.maps.Map(mapRef.current, {
        center,
        zoom,
        mapTypeControl: false,
      });

      markers.forEach(marker => {
        new google.maps.Marker({
          position: marker.position,
          map: mapInstanceRef.current,
          title: marker.title,
        });
      });
    };

    if (window.google) {
      initMap();
    } else {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }

    return () => {
      mapInstanceRef.current = null;
    };
  }, [center, markers, zoom]);

  return <div ref={mapRef} className="w-full h-full rounded-lg" />;
};

export default GoogleMapView;
