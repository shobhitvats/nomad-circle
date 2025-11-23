
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';

const INDIA_TOPO_JSON = 'https://raw.githubusercontent.com/deldersveld/topojson/master/countries/india/india-districts.json';

interface HeatmapProps {
  markers: { name: string; coordinates: [number, number] }[];
}

const Heatmap: React.FC<HeatmapProps> = ({ markers }) => {
  return (
    <ComposableMap
      projection="geoMercator"
      projectionConfig={{
        scale: 1000,
        center: [82, 22] // Center of India
      }}
      style={{
        width: '100%',
        height: 'auto',
      }}
    >
      <Geographies geography={INDIA_TOPO_JSON}>
        {({ geographies }) =>
          geographies.map(geo => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              style={{
                default: {
                  fill: '#2C3E50',
                  outline: 'none',
                },
                hover: {
                  fill: '#E74C3C',
                  outline: 'none',
                },
                pressed: {
                  fill: '#E74C3C',
                  outline: 'none',
                },
              }}
            />
          ))
        }
      </Geographies>
      {markers.map(({ name, coordinates }) => (
        <Marker key={name} coordinates={coordinates}>
          <circle r={8} fill="#F5A623" />
        </Marker>
      ))}
    </ComposableMap>
  );
};

export default Heatmap;
