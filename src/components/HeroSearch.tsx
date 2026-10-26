import { useState, useEffect } from 'react';
import {
  Calendar,
  MapPin,
  Users,
  Search,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudSun,
  Wind,
  ChevronDown
} from 'lucide-react';
import { TOP_DESTINATION_COORDS, fetchLiveWeather, WeatherData } from '../services/weather';

interface HeroSearchProps {
  onSearch: (params: { destination: string; date: string; travelers: number }) => void;
}

export default function HeroSearch({ onSearch }: HeroSearchProps) {
  const [selectedDest, setSelectedDest] = useState('Srinagar');
  const [travelDate, setTravelDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 10);
    return d.toISOString().split('T')[0];
  });
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [showTravelersDropdown, setShowTravelersDropdown] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const targetCoord =
      TOP_DESTINATION_COORDS.find((c) => c.name.toLowerCase() === selectedDest.toLowerCase()) ??
      TOP_DESTINATION_COORDS[0];

    fetchLiveWeather(targetCoord).then((w) => setWeather(w));
  }, [selectedDest]);

  const renderWeatherIcon = (iconType?: WeatherData['iconType']) => {
    switch (iconType) {
      case 'sun':
        return <Sun className="w-4 h-4 text-amber-500" />;
      case 'cloud-sun':
        return <CloudSun className="w-4 h-4 text-amber-500" />;
      case 'cloud':
        return <Cloud className="w-4 h-4 text-slate-400" />;
      case 'cloud-rain':
        return <CloudRain className="w-4 h-4 text-blue-500" />;
      case 'cloud-snow':
        return <CloudSnow className="w-4 h-4 text-sky-300" />;
      case 'wind':
        return <Wind className="w-4 h-4 text-teal-500" />;
      default:
        return <CloudSun className="w-4 h-4 text-amber-500" />;
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      destination: selectedDest,
      date: travelDate,
      travelers: adults + children
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-0 box-border">
      <form
        onSubmit={handleSearchSubmit}
        className="bg-white rounded-2xl p-2.5 sm:p-4 shadow-2xl border border-[#E5E7EB] grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-3 items-center w-full max-w-full box-border"
      >
        {/* Field 1: Destination */}
        <div className="md:col-span-4 p-2.5 sm:p-3 rounded-xl hover:bg-[#F8F7F3] transition-colors relative border border-gray-100 md:border-transparent hover:border-gray-200">
          <label className="w-full text-[11px] font-bold uppercase tracking-wider text-[#727A80] mb-1 flex items-center justify-between flex-wrap gap-1">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#A85D32] shrink-0" />
              <span>Destination</span>
            </span>
            {weather && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#173D35] bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                {renderWeatherIcon(weather.iconType)}
                <span>{weather.tempC}°C</span>
              </span>
            )}
          </label>
          <select
            value={selectedDest}
            onChange={(e) => setSelectedDest(e.target.value)}
            className="w-full max-w-full bg-transparent font-semibold text-sm sm:text-base text-[#202A2D] focus:outline-none cursor-pointer truncate"
          >
            <option value="Srinagar">Srinagar (Dal Lake & Heritage)</option>
            <option value="Gulmarg">Gulmarg (Meadows & Snow)</option>
            <option value="Pahalgam">Pahalgam (Lidder Valley)</option>
            <option value="Sonamarg">Sonamarg (Golden Glacier)</option>
            <option value="Doodhpathri">Doodhpathri (Milk Meadow)</option>
            <option value="Yusmarg">Yusmarg (Pine Trails)</option>
          </select>
        </div>

        {/* Field 2: Travel Date */}
        <div className="md:col-span-3 p-2.5 sm:p-3 rounded-xl hover:bg-[#F8F7F3] transition-colors border border-gray-100 md:border-transparent hover:border-gray-200">
          <label className="w-full text-[11px] font-bold uppercase tracking-wider text-[#727A80] mb-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#173D35] shrink-0" />
            <span>Travel Date</span>
          </label>
          <input
            type="date"
            min={todayStr}
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full max-w-full bg-transparent font-semibold text-sm sm:text-base text-[#202A2D] focus:outline-none cursor-pointer box-border"
          />
        </div>

        {/* Field 3: Travelers & Guests */}
        <div className="md:col-span-3 p-2.5 sm:p-3 rounded-xl hover:bg-[#F8F7F3] transition-colors relative border border-gray-100 md:border-transparent hover:border-gray-200">
          <label className="w-full text-[11px] font-bold uppercase tracking-wider text-[#727A80] mb-1 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#A85D32] shrink-0" />
            <span>Travelers</span>
          </label>
          <button
            type="button"
            onClick={() => setShowTravelersDropdown(!showTravelersDropdown)}
            className="w-full max-w-full flex items-center justify-between text-left font-semibold text-sm sm:text-base text-[#202A2D] focus:outline-none"
          >
            <span className="truncate pr-2">
              {adults} {adults === 1 ? 'Adult' : 'Adults'}
              {children > 0 ? `, ${children} ${children === 1 ? 'Child' : 'Children'}` : ''}
            </span>
            <ChevronDown className="w-4 h-4 text-[#727A80] shrink-0" />
          </button>

          {/* Popover */}
          {showTravelersDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-[#E5E7EB] p-3 sm:p-4 z-30 animate-fadeIn w-full max-w-full box-border">

              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <div>
                  <span className="text-xs font-bold text-[#202A2D] block">Adults</span>
                  <span className="text-[10px] text-[#727A80]">Age 12+</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="w-7 h-7 rounded-md border border-gray-200 text-sm font-bold flex items-center justify-center hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults(Math.min(15, adults + 1))}
                    className="w-7 h-7 rounded-md border border-gray-200 text-sm font-bold flex items-center justify-center hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="text-xs font-bold text-[#202A2D] block">Children</span>
                  <span className="text-[10px] text-[#727A80]">Age 0 - 11</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="w-7 h-7 rounded-md border border-gray-200 text-sm font-bold flex items-center justify-center hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren(Math.min(10, children + 1))}
                    className="w-7 h-7 rounded-md border border-gray-200 text-sm font-bold flex items-center justify-center hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowTravelersDropdown(false)}
                className="w-full mt-3 py-1.5 bg-[#173D35] text-white text-xs font-semibold rounded-lg"
              >
                Done
              </button>
            </div>
          )}
        </div>

        {/* CTA Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Search & Plan</span>
          </button>
        </div>
      </form>
    </div>
  );
}
