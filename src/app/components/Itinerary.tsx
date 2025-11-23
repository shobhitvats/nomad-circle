
'use client';

import { useState } from 'react';

interface ItineraryItem {
  name: string;
  date: Date;
}

const Itinerary = () => {
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
  const [newDestination, setNewDestination] = useState('');

  const handleAddDestination = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDestination.trim() !== '') {
      setItinerary([...itinerary, { name: newDestination, date: new Date() }]);
      setNewDestination('');
    }
  };

  return (
    <div className="mt-12 w-full max-w-4xl">
      <h2 className="text-3xl font-bold text-cyan-400">Your Itinerary</h2>
      <div className="mt-6 space-y-4">
        {itinerary.map((destination, index) => (
          <div key={index} className="rounded-lg bg-gray-900 p-4">
            <p className="text-xl font-bold text-pink-500">{destination.name}</p>
            <p className="text-gray-300">{destination.date.toDateString()}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleAddDestination} className="mt-6">
        <h3 className="text-xl font-bold text-cyan-400">Add to Itinerary</h3>
        <div className="mt-4">
          <input
            type="text"
            placeholder="Enter destination..."
            value={newDestination}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewDestination(e.target.value)}
            className="w-full rounded-md bg-gray-800 p-2 text-white"
          />
        </div>
        <button type="submit" className="mt-4 rounded-full bg-cyan-500 px-4 py-2 text-white hover:bg-cyan-600">Add Destination</button>
      </form>
    </div>
  );
};

export default Itinerary;
