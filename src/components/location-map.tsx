"use client";

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';

const position = { lat: 42.6635, lng: 2.5719 }; // Approximate coordinates for Bouleternère, France

export default function LocationMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-lg bg-muted text-center text-muted-foreground">
        <p>
          Google Maps API Key is missing. <br />
          Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env.local file.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-hidden rounded-lg shadow-md">
      <APIProvider apiKey={apiKey}>
        <Map
          defaultCenter={position}
          defaultZoom={14}
          mapId="fs-movement-map"
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          className="h-full min-h-[400px] w-full"
        >
          <Marker position={position} title="FS Movement" />
        </Map>
      </APIProvider>
    </div>
  );
}
