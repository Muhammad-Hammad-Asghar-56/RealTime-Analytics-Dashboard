import axios from "axios";

const GeoLocation = {
    getCoordinates: async (address, apiKey) => {
        try {
            // URL encode the address to handle spaces and special characters
            const encodedAddress = encodeURIComponent(address);

            // Make a GET request to the Google Maps Geocoding API
            const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
                params: {
                    address: encodedAddress,
                    key: apiKey,
                },
            });

            // Return the response data
            if (response.data.results && response.data.results.length > 0) {
                const firstResult = response.data.results[0]; // Get the first result
                const { lat, lng } = firstResult.geometry.location; // Extract latitude and longitude
                return { lat, lng };
            }
            return { lat: null, lng: null };
        } catch (error) {
            console.error('Error fetching geocode data:', error);
            throw error; // Propagate error to the caller
        }
    }
}

console.log(await GeoLocation.getCoordinates("h 12 st12 jahngir street, singhpura lahore, pakistan", "AIzaSyDL6Kqr00v5lAwb0sHyjsNfiXNLXvQJxeM"))
export default GeoLocation;