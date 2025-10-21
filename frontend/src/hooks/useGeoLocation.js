// frontend/src/hooks/useGeoLocation.js

import { useState, useEffect } from 'react';
import { api } from '../services/api'; // Assuming the API service is correctly linked

/**
 * Custom hook to get the user's current geo-location and fetch nearby listings
 * using the coordinates and PostGIS on the backend.
 * * @param {string} productFilter - Optional product name to filter nearby listings.
 * @param {number} radius - Search radius in meters (default 10,000 meters = 10 km).
 * @returns {object} { location, nearbyListings, isLoading, error }
 */
export function useGeoLocation(productFilter = '', radius = 10000) {
    const [location, setLocation] = useState(null); // Stores { lat: X, lng: Y }
    const [nearbyListings, setNearbyListings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setIsLoading(true);
        setError(null);
        
        // 1. Check for Geolocation API support
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser. Location-based features disabled.");
            setIsLoading(false);
            return;
        }

        // 2. Success callback for position retrieval
        const positionSuccess = async (position) => {
            const { latitude, longitude } = position.coords;
            const newLocation = { lat: latitude, lng: longitude };
            setLocation(newLocation);

            // 3. Fetch Nearby Listings from Backend API
            try {
                // API endpoint designed to use PostGIS query: 
                // SELECT * FROM listings WHERE ST_DWithin(location, ST_MakePoint(lng, lat)::geography, radius)
                const params = { 
                    lat: latitude, 
                    lng: longitude, 
                    product: productFilter,
                    radius: radius
                };
                
                const response = await api.get('/listings/nearby', { params });
                setNearbyListings(response.data.listings || []);
            } catch (apiError) {
                console.error("API error fetching nearby listings:", apiError);
                setError("Failed to fetch nearby listings from the server.");
            } finally {
                setIsLoading(false);
            }
        };

        // 4. Error callback for position retrieval
        const positionError = (posError) => {
            console.error("Geolocation error:", posError);
            let message = "Unable to retrieve your location.";
            if (posError.code === posError.PERMISSION_DENIED) {
                message = "Location access denied by user. Please enable location services in your browser settings.";
            }
            setError(message);
            setIsLoading(false);
        };

        // 5. Request the user's current position
        navigator.geolocation.getCurrentPosition(
            positionSuccess,
            positionError,
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );

    }, [productFilter, radius]); // Dependency array: re-run if filters change

    return { location, nearbyListings, isLoading, error };
}