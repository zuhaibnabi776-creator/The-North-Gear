import React, { useState } from 'react';
import ReadingProgressBar from './components/ReadingProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TripTimeline from './components/TripTimeline';
import Destinations from './components/Destinations';
import { DestinationModal } from './components/DestinationModal';
import TourPackages from './components/TourPackages';
import { Experiences } from './components/Experiences';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { QuoteInquiry } from './components/QuoteInquiry';
import { Contact } from './components/Contact';
import { InstagramFeed } from './components/InstagramFeed';
import Footer from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { DESTINATIONS } from './data/destinations';
import { Destination } from './types';
import { TourPackage } from './data/packages';

export default function App() {
  const [selectedDestination, setSelectedDestination] = useState<string | undefined>(undefined);
  const [selectedExperience, setSelectedExperience] = useState<string | undefined>(undefined);
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);
  const [selectedTravelers, setSelectedTravelers] = useState<number | undefined>(undefined);
  const [modalDestination, setModalDestination] = useState<Destination | null>(null);

  const scrollToPlanTrip = () => {
    const el = document.getElementById('plan-trip');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDestinations = () => {
    const el = document.getElementById('destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDestinationForTrip = (destName?: string) => {
    if (destName) {
      setSelectedDestination(destName);
    }
    scrollToPlanTrip();
  };

  const handleSelectExperienceForTrip = (expTitle: string) => {
    setSelectedExperience(expTitle);
    scrollToPlanTrip();
  };

  const handleFooterDestinationClick = (destQuery: string) => {
    const found = DESTINATIONS.find(
      (d) =>
        d.name.toLowerCase().includes(destQuery.toLowerCase()) ||
        destQuery.toLowerCase().includes(d.name.toLowerCase())
    );
    if (found) {
      setModalDestination(found);
    } else {
      scrollToDestinations();
    }
  };

  const handleBookPackage = (pkg: TourPackage) => {
    setSelectedPackage(`${pkg.name} (${pkg.duration})`);
    if (pkg.destinations.length > 0) {
      setSelectedDestination(pkg.destinations[0]);
    }
    scrollToPlanTrip();
  };

  const handleSearchSubmit = (params: { destination: string; date: string; travelers: number }) => {
    setSelectedDestination(params.destination);
    setSelectedDate(params.date);
    setSelectedTravelers(params.travelers);
    scrollToPlanTrip();
  };

  return (
    <div className="min-h-screen bg-[#F8F7F3] text-[#202A2D] flex flex-col antialiased selection:bg-[#A85D32]/20 selection:text-[#A85D32] pb-16 md:pb-0">
      {/* Subtle Viewport Progress Bar Tracking Destination Reading Depth */}
      <ReadingProgressBar targetId="destinations" />

      {/* Sticky Header with Exact Circular Logo Placement */}
      <Navbar onOpenQuote={scrollToPlanTrip} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Cinematic Hero Section with Integrated Search Bar */}
        <Hero
          onExploreClick={scrollToDestinations}
          onPlanTripClick={scrollToPlanTrip}
          onSearchSubmit={handleSearchSubmit}
        />

        {/* 2. Interactive 5-Day Trip Timeline (Classic Kashmir Circuit) */}
        <TripTimeline onPlanTrip={handleSelectDestinationForTrip} />

        {/* 3. Popular Destinations with Real-Time Weather Badges */}
        <Destinations
          onSelectDestination={(dest) => setModalDestination(dest)}
          onPlanTrip={handleSelectDestinationForTrip}
        />

        {/* 4. Tour Packages with Custom Quotes on Request and Direct Booking Drawer */}
        <TourPackages onBookPackage={handleBookPackage} />

        {/* 5. Curated Travel Experiences */}
        <Experiences onPlanExperience={handleSelectExperienceForTrip} />

        {/* 6. About North Gear by Leyaqat Bhat */}
        <About onPlanTrip={scrollToPlanTrip} />

        {/* 7. Editorial Photo Gallery */}
        <Gallery />

        {/* 8. Genuine Customer Reviews & Moderation System */}
        <Reviews />

        {/* 9. Travel Inquiry Form & Itinerary Customization */}
        <QuoteInquiry
          initialDestination={selectedDestination}
          initialExperience={selectedExperience}
          initialPackage={selectedPackage}
          initialDate={selectedDate}
          initialTravelers={selectedTravelers}
          onClearPackage={() => setSelectedPackage(undefined)}
        />

        {/* 10. Direct Contact Channels */}
        <Contact />

        {/* 11. Official Instagram Stream */}
        <InstagramFeed />
      </main>

      {/* Destination Detail Modal */}
      <DestinationModal
        destination={modalDestination}
        onClose={() => setModalDestination(null)}
        onSelectForTrip={(name) => {
          setModalDestination(null);
          handleSelectDestinationForTrip(name);
        }}
      />

      {/* Deep Forest-Green Footer with Comprehensive Navigation */}
      <Footer
        onOpenQuote={scrollToPlanTrip}
        onSelectDestinationGuide={handleFooterDestinationClick}
        onSelectExperienceCategory={handleSelectExperienceForTrip}
      />

      {/* Floating WhatsApp and Fixed Mobile Bottom Bar */}
      <FloatingContact onOpenQuote={scrollToPlanTrip} />
    </div>
  );
}
