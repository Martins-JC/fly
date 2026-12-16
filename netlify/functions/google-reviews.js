// Netlify Function: fetch Google Places reviews server-side (API key stays private).
const PLACE_ID = process.env.GOOGLE_PLACE_ID || "ChIJ5z_IGlSzoJMRU7NImPLd5zU";

exports.handler = async function () {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return { statusCode: 503, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify({ error: "Google Places API key is not configured." }) };
  }

  try {
    const response = await fetch(
      "https://places.googleapis.com/v1/places/" + encodeURIComponent(PLACE_ID) + "?languageCode=pt-BR&regionCode=BR",
      {
        method: "GET",
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "id,displayName,rating,userRatingCount,reviews,googleMapsUri"
        }
      }
    );

    if (!response.ok) {
      const detail = await response.text();
      console.error("Google Places API error:", response.status, detail);
      return { statusCode: 502, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify({ error: "Google Places API request failed." }) };
    }

    const place = await response.json();
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=900, s-maxage=900"
      },
      body: JSON.stringify({
        name: place.displayName && place.displayName.text ? place.displayName.text : "Fly Park Indoor",
        rating: place.rating || 0,
        userRatingCount: place.userRatingCount || 0,
        reviews: Array.isArray(place.reviews) ? place.reviews : [],
        googleMapsUri: place.googleMapsUri || "https://www.google.com/maps/search/?api=1&query=Fly+Park+Indoor+Sorriso+MT"
      })
    };
  } catch (error) {
    console.error("Google reviews function error:", error);
    return { statusCode: 500, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify({ error: "Unable to load Google reviews." }) };
  }
};
