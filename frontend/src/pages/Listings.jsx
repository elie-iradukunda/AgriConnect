import React, { useEffect, useState } from 'react';
import { DollarSign, Package, MapPin, Loader2, Zap } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api/listings';

const ListingCard = ({ listing }) => {
  const fallbackImage = `https://source.unsplash.com/400x200/?${listing.product_name || 'agriculture'}`;
  return (
    <div className="border border-gray-100 bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
      
      {/* Image */}
      <div className="mb-4 h-40 bg-gray-100 rounded-lg overflow-hidden border border-gray-50">
        <img
          src={listing.image_url || fallbackImage}
          alt={listing.product_name}
          className="w-full h-full object-cover transition duration-500 hover:scale-105"
          onError={(e) => e.target.src = fallbackImage}
        />
      </div>

      {/* Details */}
      <div>
        <h2 className="text-2xl font-extrabold mb-2 text-green-700">{listing.product_name}</h2>
        <div className="text-gray-600 text-sm space-y-1">
          <p className="flex items-center font-medium text-gray-700">
            <MapPin className="h-4 w-4 mr-1 text-red-500" />
            {listing.user_location || 'Unknown Location'}
          </p>
          <p className="flex items-center">
            <Package className="h-4 w-4 mr-1 inline text-gray-400" /> {listing.quantity} {listing.unit}
          </p>
          {listing.ai_suggestion && (
            <p className="text-xs text-blue-700 flex items-center mt-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
              <Zap className="h-3 w-3 mr-1" /> AI Forecast: RWF {new Intl.NumberFormat().format(listing.ai_suggestion)}
            </p>
          )}
          <p className="text-2xl md:text-3xl font-black text-gray-900 pt-1">
            RWF {new Intl.NumberFormat().format(listing.price)}{' '}
            <span className="text-base font-medium text-gray-500">/ {listing.unit}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(API_BASE_URL);
        if (!res.ok) throw new Error(`HTTP Error! Status: ${res.status}`);
        const data = await res.json();
        setListings(data.listings || data); // Handle if API returns { listings: [...] }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="h-10 w-10 text-green-600 animate-spin mr-3" />
        <p className="text-xl font-semibold text-gray-700">Loading Listings...</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-red-600 font-bold text-lg">{error}</p>
      </div>
    );

  if (listings.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-700 font-semibold text-lg">No listings available.</p>
      </div>
    );

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-8 text-gray-800">📦 Listings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {listings.map(listing => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
};

export default Listings;
