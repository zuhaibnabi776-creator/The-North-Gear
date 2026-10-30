import { useState, useEffect } from 'react';
import {
  MapPin,
  Clock,
  ArrowRight,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudSun,
  Wind,
  Compass
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { Destination } from '../types';
import { fetchAllValleyWeather, WeatherData } from '../services/weather';
import { handleImageError } from '../assets/images';

interface DestinationsProps {
  onSelectDestination: (dest: Destination) => void;
  onPlanTrip: (destinationName: string) => void;
}

// Professional shimmer skeleton component matching destination card layout
export function DestinationCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm flex flex-col justify-between">
      <div>
        {/* Image skeleton with shimmer */}
        <div className="h-64 skeleton-shimmer relative">
          <div className="absolute top-3.5 right-3.5 w-24 h-7 bg-white/70 backdrop-blur-sm rounded-lg" />
          <div className="absolute bottom-3.5 left-3.5 w-28 h-6 bg-black/20 rounded-md" />
        </div>

        {/* Content skeleton with shimmer lines */}
        <div className="p-6 space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="h-6 skeleton-shimmer rounded-md w-1/2" />
            <div className="h-4 skeleton-shimmer rounded w-1/4" />
          </div>
          <div className="space-y-2 pt-1">
            <div className="h-3.5 skeleton-shimmer rounded w-full" />
            <div className="h-3.5 skeleton-shimmer rounded w-4/5" />
          </div>
          <div className="flex gap-2 pt-2">
            <div className="h-6 skeleton-shimmer rounded-md w-24" />
            <div className="h-6 skeleton-shimmer rounded-md w-28" />
          </div>
        </div>
      </div>

      {/* Card Actions skeleton */}
      <div className="p-6 pt-0 border-t border-gray-100 mt-2 flex items-center gap-3">
        <div className="flex-1 h-10 skeleton-shimmer rounded-xl" />
        <div className="flex-1 h-10 skeleton-shimmer rounded-xl" />
      </div>
    </div>
  );
}

export default function Destinations({
  onSelectDestination,
  onPlanTrip
}: DestinationsProps) {
  const [filter, setFilter] = useState<'all' | 'featured' | 'alpine' | 'valleys'>('all');
  const [weatherMap, setWeatherMap] = useState<Record<string, WeatherData>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isFilterTransition, setIsFilterTransition] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetchAllValleyWeather()
      .then((data) => {
        if (isMounted) {
          setWeatherMap(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleFilterChange = (newFilter: 'all' | 'featured' | 'alpine' | 'valleys') => {
    if (newFilter === filter) return;
    setIsFilterTransition(true);
    setFilter(newFilter);
    setTimeout(() => {
      setIsFilterTransition(false);
    }, 280);
  };

  const renderWeatherIcon = (iconType?: WeatherData['iconType']) => {
    switch (iconType) {
      case 'sun':
        return <Sun className="w-3.5 h-3.5 text-amber-500" />;
      case 'cloud-sun':
        return <CloudSun className="w-3.5 h-3.5 text-amber-500" />;
      case 'cloud':
        return <Cloud className="w-3.5 h-3.5 text-slate-400" />;
      case 'cloud-rain':
        return <CloudRain className="w-3.5 h-3.5 text-blue-500" />;
      case 'cloud-snow':
        return <CloudSnow className="w-3.5 h-3.5 text-sky-300" />;
      case 'wind':
        return <Wind className="w-3.5 h-3.5 text-teal-500" />;
      default:
        return <CloudSun className="w-3.5 h-3.5 text-amber-500" />;
    }
  };

  const primarySixIds = ['srinagar', 'gulmarg', 'pahalgam', 'sonamarg', 'doodhpathri', 'yusmarg'];

  const filteredDestinations = DESTINATIONS.filter((d) => {
    if (filter === 'featured') return primarySixIds.includes(d.id);
    if (filter === 'all') return true;
    return d.category === filter;
  });

  return (
    <section id="destinations" className="py-24 bg-[#F8F7F3] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A85D32] mb-3">
              <Compass className="w-4 h-4" />
              <span>Explore Kashmir Valley</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#202A2D] tracking-tight mb-4">
              Explore the Beauty of Kashmir
            </h2>
            <p className="text-base sm:text-lg text-[#727A80] leading-relaxed">
              From breathtaking mountain valleys to peaceful alpine lakes, discover all 11 destinations that make Kashmir unforgettable.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl border border-[#E5E7EB] self-start md:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#173D35] text-white shadow-sm'
                  : 'text-[#727A80] hover:text-[#202A2D]'
              }`}
            >
              All 11 Places
            </button>
            <button
              onClick={() => handleFilterChange('featured')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'featured'
                  ? 'bg-[#173D35] text-white shadow-sm'
                  : 'text-[#727A80] hover:text-[#202A2D]'
              }`}
            >
              Top 6 Destinations
            </button>
            <button
              onClick={() => handleFilterChange('alpine')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'alpine'
                  ? 'bg-[#173D35] text-white shadow-sm'
                  : 'text-[#727A80] hover:text-[#202A2D]'
              }`}
            >
              Alpine & Snow
            </button>
            <button
              onClick={() => handleFilterChange('valleys')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'valleys'
                  ? 'bg-[#173D35] text-white shadow-sm'
                  : 'text-[#727A80] hover:text-[#202A2D]'
              }`}
            >
              Meadows & Valleys
            </button>
          </div>
        </div>

        {/* Destination Cards Grid with Skeleton Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading || isFilterTransition ? (
            <>
              <DestinationCardSkeleton />
              <DestinationCardSkeleton />
              <DestinationCardSkeleton />
              <DestinationCardSkeleton />
              <DestinationCardSkeleton />
              <DestinationCardSkeleton />
            </>
          ) : (
            filteredDestinations.map((dest) => {
              const weather = weatherMap[dest.id];
              return (
                <div
                  key={dest.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Container with Consistent Aspect Ratio */}
                    <div className="relative h-64 overflow-hidden bg-gray-100">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => handleImageError(e)}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                      {/* Live Weather Badge (Top Right) */}
                      {weather && (
                        <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/40 shadow-sm flex items-center gap-1.5 text-xs font-bold text-[#173D35]">
                          {renderWeatherIcon(weather.iconType)}
                          <span>{weather.tempC}°C</span>
                          <span className="hidden sm:inline text-[10px] font-normal text-[#727A80]">
                            · {weather.condition}
                          </span>
                        </div>
                      )}

                      {/* Distance Badge (Bottom Left) */}
                      <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 text-white text-xs font-medium bg-black/40 backdrop-blur-md px-3 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5 text-[#C8A96B]" />
                        <span>{dest.distanceFromSrinagar}</span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-2xl font-heading font-bold text-[#202A2D] group-hover:text-[#A85D32] transition-colors">
                          {dest.name}
                        </h3>
                        <span className="text-xs text-[#727A80] font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#A85D32]" />
                          {dest.altitude}
                        </span>
                      </div>

                      <p className="text-sm text-[#727A80] leading-relaxed mb-4 line-clamp-2">
                        {dest.shortDescription}
                      </p>

                      {/* Key Highlights preview */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {dest.keyAttractions.slice(0, 2).map((att) => (
                          <span
                            key={att}
                            className="text-[11px] font-medium text-[#173D35] bg-[#F8F7F3] px-2.5 py-1 rounded-md border border-[#E5E7EB]"
                          >
                            {att}
                          </span>
                        ))}
                        {dest.keyAttractions.length > 2 && (
                          <span className="text-[11px] font-medium text-[#727A80] px-1 py-1">
                            +{dest.keyAttractions.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-6 pt-0 border-t border-gray-100 mt-2 flex items-center gap-3">
                    <button
                      onClick={() => onSelectDestination(dest)}
                      className="flex-1 py-2.5 rounded-xl border border-[#E5E7EB] bg-white hover:bg-gray-50 text-[#202A2D] text-xs font-semibold transition-colors text-center cursor-pointer"
                    >
                      Explore Details
                    </button>
                    <button
                      onClick={() => onPlanTrip(dest.name)}
                      className="flex-1 py-2.5 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white text-xs font-semibold transition-all shadow-sm hover:shadow text-center cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>Plan Trip</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
