import { GoogleMap, Marker, InfoWindow, useLoadScript } from "@react-google-maps/api";
import { useState } from "react";

const containerStyle = {
  width: "100%",
  height: "400px",
  borderRadius: "12px"
};

function MapView({ hospitals, userLat, userLon }) {

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyBanM4dGqHHF4OWh5q89M3425omf48xFOQ"
  });

  const [selectedHospital, setSelectedHospital] = useState(null);

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={{ lat: userLat, lng: userLon }}
      zoom={12}
    >

      {/* User Marker */}
      <Marker
        position={{ lat: userLat, lng: userLon }}
        icon={{
          url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
        }}
      />

      {/* Hospital Markers */}
      {hospitals.map((h, i) => (
        <Marker
          key={i}
          position={{
            lat: parseFloat(h.latitude),
            lng: parseFloat(h.longitude)
          }}
          onClick={() => setSelectedHospital(h)}
        />
      ))}

      {/* Info Window */}
      {selectedHospital && (
        <InfoWindow
          position={{
            lat: parseFloat(selectedHospital.latitude),
            lng: parseFloat(selectedHospital.longitude)
          }}
          onCloseClick={() => setSelectedHospital(null)}
        >
          <div>
            <h4>{selectedHospital.hospital}</h4>
            <p>Service: {selectedHospital.service}</p>
            <p>Price: ₹{selectedHospital.price}</p>
            <p>Distance: {selectedHospital.distance_km} km</p>
          </div>
        </InfoWindow>
      )}

    </GoogleMap>
  );
}

export default MapView;