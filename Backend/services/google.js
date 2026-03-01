import axios from 'axios';

// All 35 categories mapped to Google Places text query keywords
export const CATEGORIES = [
    { label: "🍕 Restaurant", value: "restaurant" },
    { label: "☕ Cafe / Coffee", value: "cafe" },
    { label: "🍺 Bar / Pub", value: "bar" },
    { label: "🥡 Fast Food", value: "fast food restaurant" },
    { label: "🍽️ Catering Service", value: "catering" },
    { label: "🏥 Hospital", value: "hospital" },
    { label: "👨‍⚕️ Doctor / Clinic", value: "medical clinic" },
    { label: "🦷 Dentist", value: "dentist" },
    { label: "💊 Pharmacy", value: "pharmacy" },
    { label: "👓 Optician / Eye Care", value: "optician" },
    { label: "💇 Hair Salon", value: "hair salon" },
    { label: "💅 Nail Salon", value: "nail salon" },
    { label: "🧖 Spa / Wellness", value: "spa" },
    { label: "🏋️ Gym / Fitness", value: "gym" },
    { label: "🏊 Swimming Pool", value: "swimming pool" },
    { label: "🏫 School", value: "school" },
    { label: "🎓 University / College", value: "university" },
    { label: "📚 Library", value: "library" },
    { label: "🚗 Car Dealership", value: "car dealer" },
    { label: "🔧 Auto Repair / Garage", value: "auto repair shop" },
    { label: "⛽ Gas Station", value: "gas station" },
    { label: "🛒 Supermarket", value: "supermarket" },
    { label: "👗 Clothing Store", value: "clothing store" },
    { label: "💻 Electronics Store", value: "electronics store" },
    { label: "🏦 Bank / Finance", value: "bank" },
    { label: "⚖️ Lawyer / Legal", value: "law firm" },
    { label: "🏘️ Real Estate Agency", value: "real estate agency" },
    { label: "🏨 Hotel", value: "hotel" },
    { label: "🔌 Electrician", value: "electrician" },
    { label: "🚿 Plumber", value: "plumber" },
    { label: "🔒 Locksmith", value: "locksmith" },
    { label: "🧹 Cleaning Service", value: "cleaning service" },
    { label: "🌿 Landscaping / Garden", value: "landscaping" },
    { label: "🐾 Veterinary / Pet", value: "veterinary" },
    { label: "📱 Phone Repair", value: "phone repair" },
];

export const searchLeads = async (category, city, radiusKm = 10) => {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;

    if (!apiKey || apiKey === 'YOUR_GOOGLE_MAPS_API_KEY_HERE') {
        throw new Error("Missing GOOGLE_PLACES_API_KEY inside Backend/.env");
    }

    const query = `${category} in ${city}`;
    let allPlaces = [];
    let pageToken = null;

    try {
        // Google Places API (New) Text Search — up to 3 pages of 20 = 60 leads
        for (let i = 0; i < 3; i++) {
            const payload = {
                textQuery: query,
                pageSize: 20,
                // Rank by distance to the city center
                rankPreference: "DISTANCE",
            };

            // Include page token for subsequent pages
            if (pageToken) payload.pageToken = pageToken;

            const response = await axios.post(
                'https://places.googleapis.com/v1/places:searchText',
                payload,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'X-Goog-Api-Key': apiKey,
                        // Request ONLY the fields we need (saves cost)
                        'X-Goog-FieldMask': [
                            'places.id',
                            'places.displayName',
                            'places.formattedAddress',
                            'places.nationalPhoneNumber',
                            'places.internationalPhoneNumber',
                            'places.websiteUri',
                            'places.rating',
                            'places.userRatingCount',
                            'places.location',
                            'places.primaryType',
                            'places.businessStatus',
                            'nextPageToken'
                        ].join(',')
                    }
                }
            );

            const places = response.data.places || [];
            allPlaces = [...allPlaces, ...places];

            pageToken = response.data.nextPageToken || null;
            if (!pageToken) break;

            // Small delay required by Google before next page token is valid
            if (i < 2) await new Promise(r => setTimeout(r, 2000));
        }

        // Filter by operational businesses only
        const operational = allPlaces.filter(p =>
            !p.businessStatus || p.businessStatus === 'OPERATIONAL'
        );

        // Map Google response → our Lead schema
        return operational.map(place => ({
            placeId: place.id,
            name: place.displayName?.text || '',
            address: place.formattedAddress || '',
            phone: place.nationalPhoneNumber || place.internationalPhoneNumber || '',
            email: '', // Google Places API does not provide emails (no API does)
            website: place.websiteUri || '',
            rating: place.rating || 0,
            reviews: place.userRatingCount || 0,
            lat: place.location?.latitude || 0,
            lng: place.location?.longitude || 0,
            city: city,
            type: place.primaryType || category
        }));

    } catch (error) {
        const errMsg = error.response?.data?.error?.message || error.message;
        console.error("Google Places API Error:", errMsg);
        throw new Error(errMsg || "Failed to fetch data from Google Places API");
    }
};
