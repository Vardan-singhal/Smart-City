import { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from 'react-leaflet';
import MainLayout from '../../components/layout/MainLayout';
import { useIssues } from '../../app/store';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const CityMap = () => {
  const { issues } = useIssues();
  const [mapCenter] = useState([40.7128, -74.006]);
  const [zoom] = useState(13);

  const mockLocations = [
    {
      id: 1,
      lat: 40.7128,
      lng: -74.006,
      title: 'Pothole on Main Street',
      status: 'pending',
    },
    {
      id: 2,
      lat: 40.7589,
      lng: -73.9851,
      title: 'Street Light Out',
      status: 'in-progress',
    },
    {
      id: 3,
      lat: 40.7505,
      lng: -73.9934,
      title: 'Garbage Collection Issue',
      status: 'resolved',
    },
  ];

  const getMarkerColor = (status) => {
    const colors = {
      pending: 'red',
      'in-progress': 'orange',
      resolved: 'green',
      closed: 'gray',
    };
    return colors[status] || 'blue';
  };

  const createCustomIcon = (color) =>
    new L.Icon({
      iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
      shadowUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

  return (
    <MainLayout>
      <div className="map-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-4">
          <h2 className="mb-0">City Map</h2>

          <div className="d-flex flex-column flex-sm-row gap-2 w-100 w-md-auto">
            <select className="form-select w-100 w-md-auto">
              <option>All Issues</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <select className="form-select w-100 w-md-auto">
              <option>All Types</option>
              <option>Pothole</option>
              <option>Lighting</option>
              <option>Garbage</option>
            </select>
          </div>
        </div>

        {/* Map */}
        <div className="card">
          <div className="card-body p-0">
            <div
              style={{
                height: '60vh',
                minHeight: '320px',
                width: '100%',
              }}
            >
              <MapContainer
                center={mapCenter}
                zoom={zoom}
                style={{
                  height: '100%',
                  width: '100%',
                }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; OpenStreetMap contributors'
                />

                {mockLocations.map((location) => (
                  <Marker
                    key={location.id}
                    position={[
                      location.lat,
                      location.lng,
                    ]}
                    icon={createCustomIcon(
                      getMarkerColor(location.status)
                    )}
                  >
                    <Popup>
                      <div>
                        <h6 className="mb-1">
                          {location.title}
                        </h6>
                        <p className="mb-1">
                          Status:{' '}
                          <strong>
                            {location.status}
                          </strong>
                        </p>
                        <small className="text-muted">
                          {location.lat.toFixed(
                            4
                          )},{' '}
                          {location.lng.toFixed(4)}
                        </small>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>

        {/* Bottom Panels */}
        <div className="row g-3 mt-4">
          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-header">
                <h5 className="mb-0">Legend</h5>
              </div>
              <div className="card-body">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-danger rounded me-2"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                    ></div>
                    <span>Pending Issues</span>
                  </div>

                  <div className="d-flex align-items-center">
                    <div
                      className="bg-warning rounded me-2"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                    ></div>
                    <span>In Progress</span>
                  </div>

                  <div className="d-flex align-items-center">
                    <div
                      className="bg-success rounded me-2"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                    ></div>
                    <span>Resolved</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-header">
                <h5 className="mb-0">Map Controls</h5>
              </div>
              <div className="card-body">
                <div className="d-flex flex-wrap gap-2">
                  <button className="btn btn-outline-primary btn-sm">
                    Show Heatmap
                  </button>
                  <button className="btn btn-outline-primary btn-sm">
                    Show Zones
                  </button>
                  <button className="btn btn-outline-primary btn-sm">
                    Reset View
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CityMap;
