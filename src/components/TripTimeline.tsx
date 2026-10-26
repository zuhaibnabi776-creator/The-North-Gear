import { useState } from 'react';
import {
  Calendar,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Camera,
  Coffee,
  CheckCircle2
} from 'lucide-react';

interface DayPlan {
  day: number;
  title: string;
  location: string;
  route: string;
  transitTime: string;
  highlights: string[];
  morning: string;
  afternoon: string;
  evening: string;
  localTip: string;
  image: string;
}

const ITINERARY_DAYS: DayPlan[] = [
  {
    day: 1,
    title: 'Arrival in Paradise & Sunset Shikara on Dal Lake',
    location: 'Srinagar',
    route: 'Airport ➔ Boulevard Road ➔ Houseboat',
    transitTime: '45 mins (16 km)',
    highlights: ['Traditional Shikara Cruise', 'Dal Lake Floating Market', 'Heritage Houseboat Check-in'],
    morning: 'Warm Kashmiri welcome at Srinagar Airport by North Gear chauffeur, scenic drive along Boulevard Road with mountain backdrops.',
    afternoon: 'Check-in to your hand-carved cedarwood luxury houseboat. Enjoy freshly brewed saffron Kahwa tea on the front sun-deck.',
    evening: 'A serene 1-hour Shikara ride across the tranquil waters of Dal Lake during sunset, passing floating vegetable gardens and lotus ponds.',
    localTip: 'Ask your Shikara captain to row toward Char Chinar as dusk sets in; the sunset reflections against the Zabarwan range are unmatched.',
    image: '/src/assets/images/dest_dal_lake_1792947072214.jpg'
  },
  {
    day: 2,
    title: 'Mughal Gardens, Shankaracharya & Historic Downtown',
    location: 'Srinagar Old City',
    route: 'Boulevard ➔ Nishat ➔ Shalimar ➔ Old City',
    transitTime: '1.5 hrs total scenic driving',
    highlights: ['Nishat Bagh Terraces', 'Shalimar Bagh Fountains', 'Jamia Masjid Architecture'],
    morning: 'Visit the royal terraced Mughal Gardens: Nishat Bagh (Garden of Bliss) and Shalimar Bagh (Abode of Love), built during Emperor Jahangir’s reign.',
    afternoon: 'Ascend Shankaracharya Hill for panoramic 360-degree views over Srinagar valley, followed by authentic Kashmiri Harissa/Wazwan culinary lunch.',
    evening: 'Guided walking trail through Srinagar’s historical downtown: wooden architecture, copper-engraving workshops, and local saffron spice bazaars.',
    localTip: 'Stop by the local bakeries (Kandur) in the Old City for fresh Girda bread and salt tea (Noon Chai).',
    image: '/src/assets/images/dest_mughal_gardens_1792947130149.jpg'
  },
  {
    day: 3,
    title: 'High Alpine Ascent to the Meadows of Gulmarg',
    location: 'Gulmarg',
    route: 'Srinagar ➔ Tangmarg ➔ Gulmarg',
    transitTime: '1.5 hrs (52 km)',
    highlights: ['Tangmarg Pine Forest', 'Apharwat Peak Gondola', 'Highest 18-Hole Golf Course'],
    morning: 'Scenic uphill drive passing through the towering pine woods of Tangmarg. Transition to the world-renowned meadow of flowers at 2,650 meters.',
    afternoon: 'Board the Gulmarg Gondola — one of the highest cable cars in the world — ascending to Phase 1 (Kongdoori) and Phase 2 (Apharwat Peak at 4,200m).',
    evening: 'Gentle walk around the historic St. Mary’s Church and the historic golf meadow. Relax beside a roaring fireplace at an alpine hotel.',
    localTip: 'Phase 2 Gondola tickets sell out rapidly during peak seasons; North Gear coordinates pre-booking so you never queue in lines.',
    image: '/src/assets/images/dest_gulmarg_snow_1792947072557.jpg'
  },
  {
    day: 4,
    title: 'Lidder River Whispers & Pine Forests of Pahalgam',
    location: 'Pahalgam',
    route: 'Gulmarg ➔ Pampore Saffron Fields ➔ Pahalgam',
    transitTime: '3 hrs (140 km)',
    highlights: ['Pampore Saffron Plateaus', 'Lidder Valley Rapids', 'Baisaran Mini-Switzerland'],
    morning: 'Drive towards south Kashmir, halting briefly at the saffron fields of Pampore and ancient Avantipura temple ruins.',
    afternoon: 'Arrive at the verdant Lidder Valley. Take a picturesque horseback or walking trail up to Baisaran meadow, encircled by dense deodar forests.',
    evening: 'Stroll along the rushing white-water currents of the Lidder River. Enjoy fresh Himalayan river trout prepared at a local riverfront café.',
    localTip: 'Pack a light fleece jacket for the evening Lidder river breeze, which stays brisk and refreshing even in mid-summer.',
    image: '/src/assets/images/dest_pahalgam_valley_1792947073074.jpg'
  },
  {
    day: 5,
    title: 'Betaab Valley Morning Stroll & Airport Farewell',
    location: 'Pahalgam & Srinagar',
    route: 'Pahalgam ➔ Srinagar Airport',
    transitTime: '2 hrs (90 km)',
    highlights: ['Betaab Valley Meadows', 'Kashmir Willow Bat Mills', 'Safe Airport Drop'],
    morning: 'Early morning visit to Betaab Valley, named after the iconic Bollywood movie, framed by sheer snow-capped cliffs and crystal streams.',
    afternoon: 'Leisurely return drive towards Srinagar, with an optional stop at Sangam to observe artisanal Kashmir willow cricket bat craftsmanship.',
    evening: 'Direct drop-off at Srinagar International Airport with assisted baggage coordination and unforgettable Himalayan memories.',
    localTip: 'Ensure arrival at Srinagar Airport at least 2.5 hours prior to your flight due to mountain security clearance protocols.',
    image: '/src/assets/images/about_kashmir_pines_1792947070578.jpg'
  }
];

interface TripTimelineProps {
  onPlanTrip: (destination?: string) => void;
}

export default function TripTimeline({ onPlanTrip }: TripTimelineProps) {
  const [activeDay, setActiveDay] = useState(1);
  const currentPlan = ITINERARY_DAYS.find((d) => d.day === activeDay) ?? ITINERARY_DAYS[0];

  return (
    <section id="itinerary" className="py-20 bg-[#F8F7F3] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A85D32] mb-3">
            <Compass className="w-4 h-4" />
            <span>Interactive 5-Day Sample Itinerary</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#202A2D] tracking-tight mb-4">
            The Classic Kashmir Circuit
          </h2>
          <p className="text-base sm:text-lg text-[#727A80] leading-relaxed">
            See how your potential 5-day mountain journey unfolds day by day, carefully balanced between iconic sights, tranquil nature walks, and authentic local living.
          </p>
        </div>

        {/* Day Selector Tabs (Clean segmented navigation) */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto gap-2 pb-4 mb-10 no-scrollbar">
          {ITINERARY_DAYS.map((item) => {
            const isActive = activeDay === item.day;
            return (
              <button
                key={item.day}
                onClick={() => setActiveDay(item.day)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#173D35] text-white shadow-md'
                    : 'bg-white text-[#202A2D] hover:bg-white/80 border border-[#E5E7EB]'
                }`}
                aria-pressed={isActive}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    isActive ? 'bg-[#A85D32] text-white' : 'bg-gray-100 text-[#727A80]'
                  }`}
                >
                  {item.day}
                </span>
                <span>Day {item.day}</span>
                <span className="hidden md:inline text-xs opacity-75 font-normal">
                  · {item.location}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Day Detail Card */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 transition-all duration-300">
          {/* Left Column: Visual & Transit Overview (5 Cols) */}
          <div className="lg:col-span-5 relative flex flex-col justify-between min-h-[340px] lg:min-h-[500px] overflow-hidden bg-[#173D35]">
            <img
              src={currentPlan.image}
              alt={currentPlan.title}
              className="absolute inset-0 w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
            />
            {/* Contrast Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#173D35] via-[#173D35]/50 to-black/30" />

            {/* Top Badge */}
            <div className="relative z-10 p-6 flex items-center justify-between">
              <span className="bg-[#A85D32] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-sm">
                Day 0{currentPlan.day} of 05
              </span>
              <div className="flex items-center gap-1.5 text-white/90 text-xs font-medium bg-black/30 backdrop-blur-sm px-3 py-1 rounded-md">
                <Clock className="w-3.5 h-3.5 text-[#C8A96B]" />
                <span>{currentPlan.transitTime}</span>
              </div>
            </div>

            {/* Bottom Info on Media */}
            <div className="relative z-10 p-6 sm:p-8 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C8A96B] uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                <span>{currentPlan.location}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-3 leading-snug">
                {currentPlan.title}
              </h3>
              <p className="text-xs text-white/80 flex items-center gap-1.5">
                <span className="font-semibold text-white">Route:</span>
                <span>{currentPlan.route}</span>
              </p>
            </div>
          </div>

          {/* Right Column: Detailed Breakdown (7 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              {/* Daily Highlights */}
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#727A80] block mb-3">
                  Day Highlights
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentPlan.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173D35] bg-[#173D35]/5 px-3 py-1.5 rounded-lg border border-[#173D35]/10"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A85D32]" />
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              {/* Day Time Progression */}
              <div className="space-y-4 mb-8">
                {/* Morning */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#F8F7F3] border border-[#E5E7EB] flex items-center justify-center text-[#A85D32] shrink-0">
                      <Coffee className="w-4 h-4" />
                    </div>
                    <div className="w-0.5 grow bg-gray-200 my-1" />
                  </div>
                  <div className="pb-2">
                    <span className="text-xs font-bold text-[#202A2D] uppercase tracking-wider block">
                      Morning
                    </span>
                    <p className="text-sm text-[#727A80] leading-relaxed">
                      {currentPlan.morning}
                    </p>
                  </div>
                </div>

                {/* Afternoon */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#F8F7F3] border border-[#E5E7EB] flex items-center justify-center text-[#173D35] shrink-0">
                      <Camera className="w-4 h-4" />
                    </div>
                    <div className="w-0.5 grow bg-gray-200 my-1" />
                  </div>
                  <div className="pb-2">
                    <span className="text-xs font-bold text-[#202A2D] uppercase tracking-wider block">
                      Afternoon
                    </span>
                    <p className="text-sm text-[#727A80] leading-relaxed">
                      {currentPlan.afternoon}
                    </p>
                  </div>
                </div>

                {/* Evening */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#F8F7F3] border border-[#E5E7EB] flex items-center justify-center text-[#C8A96B] shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#202A2D] uppercase tracking-wider block">
                      Evening
                    </span>
                    <p className="text-sm text-[#727A80] leading-relaxed">
                      {currentPlan.evening}
                    </p>
                  </div>
                </div>
              </div>

              {/* Local Insider Advice from Leyaqat Bhat */}
              <div className="bg-[#F8F7F3] rounded-xl p-4 sm:p-5 border border-[#E5E7EB] mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#A85D32] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#173D35] uppercase tracking-wider mb-1">
                      Local Insight · North Gear Note
                    </h4>
                    <p className="text-xs sm:text-sm text-[#727A80] leading-relaxed">
                      "{currentPlan.localTip}"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E5E7EB]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveDay(Math.max(1, activeDay - 1))}
                  disabled={activeDay === 1}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#727A80] hover:text-[#202A2D] disabled:opacity-30 disabled:cursor-not-allowed border border-[#E5E7EB] bg-white transition-colors"
                >
                  Previous Day
                </button>
                <button
                  onClick={() => setActiveDay(Math.min(5, activeDay + 1))}
                  disabled={activeDay === 5}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#727A80] hover:text-[#202A2D] disabled:opacity-30 disabled:cursor-not-allowed border border-[#E5E7EB] bg-white transition-colors"
                >
                  Next Day
                </button>
              </div>

              <button
                onClick={() => onPlanTrip('Classic Kashmir 5-Day Circuit')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Customize this Itinerary</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
