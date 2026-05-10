import { useState, useRef, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/premium/GlassCard';
import { GlowText } from '@/components/premium/GlowText';
import { Button } from '@/components/ui/button';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import Map, { Marker, NavigationControl, Source, Layer, MapRef } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import { 
  MapPin, 
  Clock, 
  Plus, 
  Plane,
  Hotel,
  Utensils,
  Camera,
  Calendar,
  GripVertical,
  CloudRain,
  Compass,
  Globe
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const initialItinerary = [
  {
    day: 1,
    date: 'Mon, July 12',
    city: 'Tokyo',
    coords: { lat: 35.6762, lng: 139.6503 },
    activities: [
      { id: 'act-1', time: '10:00 AM', type: 'flight', title: 'Arrival at Narita Airport', desc: 'Private luxury transfer to Shinjuku', cost: '$120' },
      { id: 'act-2', time: '02:00 PM', type: 'hotel', title: 'Check-in: Park Hyatt Tokyo', desc: 'Premium suite with panoramic city view', cost: '$850' },
      { id: 'act-3', time: '07:00 PM', type: 'food', title: 'Dinner at Sukiyabashi Jiro', desc: 'Exclusive 3-star Michelin Sushi experience', cost: '$400' },
    ]
  },
  {
    day: 2,
    date: 'Tue, July 13',
    city: 'Kyoto',
    coords: { lat: 35.0116, lng: 135.7681 },
    activities: [
      { id: 'act-4', time: '09:00 AM', type: 'camera', title: 'Fushimi Inari Shrine', desc: 'Private guided photography tour', cost: '$85' },
      { id: 'act-5', time: '01:00 PM', type: 'food', title: 'Kichi Kichi Omurice', desc: 'Viral culinary experience', cost: '$150' },
    ]
  }
];

export function ItineraryBuilder() {
  const [days, setDays] = useState(initialItinerary);
  const mapRef = useRef<MapRef>(null);

  useEffect(() => {
    if (days.length > 0 && mapRef.current) {
      const lons = days.map(d => d.coords.lng);
      const lats = days.map(d => d.coords.lat);
      const bounds = [
        [Math.min(...lons), Math.min(...lats)],
        [Math.max(...lons), Math.max(...lats)]
      ] as [[number, number], [number, number]];
      
      setTimeout(() => {
        mapRef.current?.fitBounds(bounds, { padding: 100, duration: 2000, maxZoom: 12 });
      }, 500);
    }
  }, [days]);

  const routeGeojson = useMemo(() => {
    return {
      type: 'Feature' as const,
      properties: {},
      geometry: {
        type: 'LineString' as const,
        coordinates: days.map(d => [d.coords.lng, d.coords.lat])
      }
    };
  }, [days]);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination } = result;

    const sourceDayIdx = parseInt(source.droppableId.split('-')[1]);
    const destDayIdx = parseInt(destination.droppableId.split('-')[1]);

    const newDays = [...days];
    const [movedActivity] = newDays[sourceDayIdx].activities.splice(source.index, 1);
    newDays[destDayIdx].activities.splice(destination.index, 0, movedActivity);

    setDays(newDays);
  };

  return (
    <div className="flex h-screen overflow-hidden pt-16 -mt-16 bg-[var(--bg-primary)]">
      {/* Left Panel: Itinerary Builder */}
      <div className="flex-1 overflow-y-auto p-8 pb-32 scrollbar-thin">
        <div className="max-w-3xl mx-auto space-y-8">
          <header className="space-y-4 pb-8 border-b border-white/5">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex gap-2 mb-4">
                <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20">AI Generated</Badge>
                <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/20">Luxury</Badge>
              </div>
              <GlowText as="h1" variant="white" className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Tokyo Neon & Kyoto Zen
              </GlowText>
              <div className="flex items-center gap-4 text-[var(--text-secondary)] font-medium">
                <div className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> July 12 - July 25, 2026</div>
                <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[var(--accent-cyan)]" /> Japan</div>
              </div>
            </motion.div>
          </header>

          <DragDropContext onDragEnd={onDragEnd}>
            <div className="space-y-10">
              {days.map((day, dayIdx) => (
                <div key={day.day} className="space-y-4">
                  <div className="flex items-center gap-4 mb-6 sticky top-0 bg-[var(--bg-primary)]/80 backdrop-blur-md py-4 z-10 border-b border-white/5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-cyan-500/30 flex items-center justify-center font-bold text-xl text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                      D{day.day}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{day.city}</h3>
                      <p className="text-sm text-[var(--text-secondary)]">{day.date}</p>
                    </div>
                  </div>

                  <Droppable droppableId={`day-${dayIdx}`}>
                    {(provided) => (
                      <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4 min-h-[100px]">
                        {day.activities.map((activity, idx) => (
                          <Draggable key={activity.id} draggableId={activity.id} index={idx}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                className={`transition-all ${snapshot.isDragging ? 'z-50 scale-[1.02]' : ''}`}
                                style={provided.draggableProps.style}
                              >
                                <GlassCard className={`p-4 group border ${snapshot.isDragging ? 'border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.3)] bg-white/10' : 'border-white/5 hover:border-white/20 bg-[var(--surface-card)]'} transition-colors`}>
                                  <div className="flex items-center gap-4">
                                    <div {...provided.dragHandleProps} className="text-white/20 hover:text-white/80 cursor-grab active:cursor-grabbing">
                                      <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                                      {activity.type === 'flight' && <Plane className="h-5 w-5 text-blue-400" />}
                                      {activity.type === 'hotel' && <Hotel className="h-5 w-5 text-purple-400" />}
                                      {activity.type === 'food' && <Utensils className="h-5 w-5 text-emerald-400" />}
                                      {activity.type === 'camera' && <Camera className="h-5 w-5 text-cyan-400" />}
                                    </div>
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">{activity.time}</span>
                                        <span className="w-1 h-1 rounded-full bg-white/20" />
                                        <h4 className="font-bold text-white text-lg">{activity.title}</h4>
                                      </div>
                                      <p className="text-sm text-[var(--text-secondary)]">{activity.desc}</p>
                                    </div>
                                    <div className="text-right pl-4">
                                      <p className="font-bold text-white">{activity.cost}</p>
                                    </div>
                                  </div>
                                </GlassCard>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                  
                  <button className="w-full h-12 rounded-xl border border-dashed border-white/10 hover:border-cyan-500/50 flex items-center justify-center gap-2 text-[var(--text-muted)] hover:text-cyan-400 transition-colors group">
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" /> Add Activity
                  </button>
                </div>
              ))}
            </div>
          </DragDropContext>
        </div>
      </div>

      {/* Right Panel: Interactive Map */}
      <div className="hidden lg:block w-5/12 border-l border-white/5 relative bg-[#07111f]">
        {days.length > 0 ? (
          <>
            <Map
              ref={mapRef}
              initialViewState={{ longitude: 139.6917, latitude: 35.6895, zoom: 4 }}
              mapStyle="mapbox://styles/mapbox/dark-v11"
              mapboxAccessToken="pk.eyJ1IjoiZHVtbXkiLCJhIjoiY2x4eHh4eHh4eHh4eHh4eHh4eHh4eHh4In0.dummy"
            >
              <NavigationControl position="bottom-right" />
              
              <Source id="route" type="geojson" data={routeGeojson}>
                <Layer 
                  id="route-line" 
                  type="line" 
                  source="route" 
                  layout={{ 'line-join': 'round', 'line-cap': 'round' }} 
                  paint={{ 'line-color': '#22d3ee', 'line-width': 3, 'line-opacity': 0.8, 'line-dasharray': [2, 2] }} 
                />
              </Source>

              {days.map((day, i) => (
                <Marker key={i} longitude={day.coords.lng} latitude={day.coords.lat} anchor="bottom">
                  <div className="relative flex flex-col items-center justify-center">
                    <div className="relative flex items-center justify-center w-8 h-8">
                      <div className="absolute inset-0 bg-cyan-400 rounded-full animate-ping opacity-30" />
                      <div className="w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,1)] border-2 border-[#07111f]" />
                    </div>
                    <div className="mt-1 px-3 py-1.5 bg-black/80 backdrop-blur-md rounded text-xs font-bold text-white whitespace-nowrap border border-white/10 shadow-xl">
                      {day.city}
                    </div>
                  </div>
                </Marker>
              ))}
            </Map>

            {/* Overlays */}
            <div className="absolute top-6 left-6 right-6 flex justify-between z-10 pointer-events-none">
              <GlassCard className="p-3 pointer-events-auto flex items-center gap-3 backdrop-blur-xl bg-black/40 border-white/10">
                <CloudRain className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-widest">Tokyo</p>
                  <p className="text-sm font-bold text-white">24°C, Light Rain</p>
                </div>
              </GlassCard>
              <GlassCard className="p-3 pointer-events-auto flex items-center gap-3 backdrop-blur-xl bg-black/40 border-white/10">
                <Compass className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-widest">Route Distance</p>
                  <p className="text-sm font-bold text-white">454 km Total</p>
                </div>
              </GlassCard>
            </div>
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(4,8,22,1)]" />
          </>
        ) : (
          <div className="flex items-center justify-center h-full flex-col gap-4 text-[var(--text-muted)] p-12 text-center bg-[var(--surface-card)]/50 backdrop-blur-md">
            <Globe className="w-16 h-16 animate-pulse text-cyan-400/50" />
            <GlowText as="h3" variant="white" className="text-2xl font-bold">Awaiting Destinations</GlowText>
            <p>Add places to your itinerary to map your luxury journey.</p>
          </div>
        )}
      </div>
    </div>
  );
}
