
'use client';

import { useState, useEffect } from 'react';
import Heatmap from './components/Heatmap';
import Reviews from './components/Reviews';
import BookingCalendar from './components/BookingCalendar';
import Itinerary from './components/Itinerary';
import { auth } from './firebase'; // Assuming you have firebase.js or firebase.ts setup
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User } from 'firebase/auth';

interface Destination {
  name: string;
  vibe: string;
  description: string;
  coordinates: [number, number];
}

const destinations: Destination[] = [
  {
    name: 'Rishikesh',
    vibe: 'Spiritual',
    description: 'Yoga capital of the world, on the banks of the Ganges.',
    coordinates: [78.2676, 30.0869]
  },
  {
    name: 'Kasol',
    vibe: 'Party',
    description: 'A Himalayan hotspot for backpackers and trance parties.',
    coordinates: [77.315, 32.01]
  },
  {
    name: 'Goa',
    vibe: 'Party',
    description: 'Beaches, nightlife, and a vibrant party scene.',
    coordinates: [73.7, 15.2993]
  },
  {
    name: 'Varanasi',
    vibe: 'Spiritual',
    description: 'Ancient city with spiritual rituals on the Ganges.',
    coordinates: [82.9739, 25.3176]
  },
  {
    name: 'Spiti Valley',
    vibe: 'Adventure',
    description: 'A cold desert mountain valley in the Himalayas.',
    coordinates: [78.03, 32.24]
  },
  {
    name: 'Hampi',
    vibe: 'Cultural',
    description: 'A UNESCO World Heritage Site with ancient ruins.',
    coordinates: [76.46, 15.335]
  },
  {
    name: 'Munnar',
    vibe: 'Nature',
    description: 'Lush green tea plantations in the Western Ghats.',
    coordinates: [77.0595, 10.0889]
  },
  {
    name: 'Kodaikanal',
    vibe: 'Peaceful',
    description: 'A serene hill station with a beautiful lake.',
    coordinates: [77.4892, 10.2383]
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVibe, setSelectedVibe] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [bookingDestination, setBookingDestination] = useState<Destination | null>(null);
  const [bookingDate, setBookingDate] = useState<Date | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in: ", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const handleBookNow = (destination: Destination) => {
    if (user) {
      setBookingDestination(destination);
    } else {
      alert('Please sign in to book a destination.');
    }
  };

  const handleDateSelect = (date: Date) => {
    setBookingDate(date);
  };

  const handleConfirmBooking = () => {
    // In a real app, you would handle the booking logic here (e.g., save to a database)
    if (bookingDestination && bookingDate) {
      alert(`Booking confirmed for ${bookingDestination.name} on ${bookingDate.toDateString()}`);
    }
    setBookingDestination(null);
    setBookingDate(null);
  };

  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch = destination.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVibe = selectedVibe ? destination.vibe === selectedVibe : true;
    return matchesSearch && matchesVibe;
  });

  return (
    <main className="flex min-h-screen flex-col items-center bg-black p-12 text-white">
      <header className="absolute top-0 right-0 p-4">
        {user ? (
          <button onClick={handleSignOut} className="rounded-full bg-red-600 px-4 py-2 text-white hover:bg-red-700">Sign Out</button>
        ) : (
          <button onClick={handleSignIn} className="rounded-full bg-cyan-500 px-4 py-2 text-white hover:bg-cyan-600">Sign In</button>
        )}
      </header>

      <div className="text-center">
        <h1 className="text-5xl font-bold text-cyan-400">India Offbeat Travel Platform</h1>
        <p className="mt-4 text-lg text-gray-300">Discover and book offbeat travel destinations across India.</p>
      </div>

      <div className="mt-12 w-full max-w-4xl">
        <Heatmap markers={filteredDestinations} />
      </div>

      {bookingDestination && !bookingDate && (
        <BookingCalendar onDateSelect={handleDateSelect} />
      )}

      {bookingDestination && bookingDate && (
        <div className="mt-12 w-full max-w-4xl">
          <h2 className="text-3xl font-bold text-cyan-400">Confirm Your Booking</h2>
          <div className="mt-6 rounded-lg bg-gray-900 p-6">
            <p className="text-xl">You are booking <span className="font-bold text-cyan-400">{bookingDestination.name}</span> for <span className="font-bold text-cyan-400">{bookingDate.toDateString()}</span>.</p>
            <button onClick={handleConfirmBooking} className="mt-6 rounded-full bg-cyan-500 px-4 py-2 text-white hover:bg-cyan-600">Confirm</button>
            <button onClick={() => { setBookingDestination(null); setBookingDate(null); }} className="ml-4 rounded-full bg-gray-600 px-4 py-2 text-white hover:bg-gray-700">Cancel</button>
          </div>
        </div>
      )}

      <div className="mt-12 w-full max-w-2xl">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for destinations..."
            className="w-full rounded-full bg-gray-800 px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            value={searchQuery}
          />
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <button onClick={() => setSelectedVibe('')} className={`rounded-full px-4 py-2 text-white ${!selectedVibe ? 'bg-cyan-500' : 'bg-gray-800 hover:bg-gray-700'}`}>All</button>
          <button onClick={() => setSelectedVibe('Adventure')} className={`rounded-full px-4 py-2 text-white ${selectedVibe === 'Adventure' ? 'bg-cyan-500' : 'bg-gray-800 hover:bg-gray-700'}`}>Adventure</button>
          <button onClick={() => setSelectedVibe('Peaceful')} className={`rounded-full px-4 py-2 text-white ${selectedVibe === 'Peaceful' ? 'bg-cyan-500' : 'bg-gray-800 hover:bg-gray-700'}`}>Peaceful</button>
          <button onClick={() => setSelectedVibe('Cultural')} className={`rounded-full px-4 py-2 text-white ${selectedVibe === 'Cultural' ? 'bg-cyan-500' : 'bg-gray-800 hover:bg-gray-700'}`}>Cultural</button>
          <button onClick={() => setSelectedVibe('Party')} className={`rounded-full px-4 py-2 text-white ${selectedVibe === 'Party' ? 'bg-cyan-500' : 'bg-gray-800 hover:bg-gray-700'}`}>Party</button>
          <button onClick={() => setSelectedVibe('Spiritual')} className={`rounded-full px-4 py-2 text-white ${selectedVibe === 'Spiritual' ? 'bg-cyan-500' : 'bg-gray-800 hover:bg-gray-700'}`}>Spiritual</button>
          <button onClick={() => setSelectedVibe('Nature')} className={`rounded-full px-4 py-2 text-white ${selectedVibe === 'Nature' ? 'bg-cyan-500' : 'bg-gray-800 hover:bg-gray-700'}`}>Nature</button>
        </div>
      </div>

      <div className="mt-12 grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredDestinations.map(destination => (
          <div key={destination.name} className="rounded-lg bg-gray-900 p-6 shadow-lg shadow-cyan-500/10">
            <h2 className="text-2xl font-bold text-cyan-400">{destination.name}</h2>
            <p className="mt-2 text-gray-400">{destination.description}</p>
            <p className="mt-4 text-sm font-semibold text-pink-500">{destination.vibe}</p>
            <button onClick={() => handleBookNow(destination)} className="mt-4 rounded-full bg-cyan-500 px-4 py-2 text-white hover:bg-cyan-600">Book Now</button>
          </div>
        ))}
      </div>
      {user && <Itinerary />}
      <Reviews />
    </main>
  );
}
