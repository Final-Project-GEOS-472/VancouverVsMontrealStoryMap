
export async function setupAmenitySearch(map, config) {

    const turf = window.turf;

    const categories = [
        "restaurants",
        "cafes",
        "parks",
        "libraries",
        "community_centers",
        "bars"
    ];

    let data = {};

    // Load amenity files
    for (const layer of config.layers) {

        const name = layer.id.toLowerCase();
        const category = categories.find(c => name.includes(c));

        if (!category || !layer.data) continue;

        const response = await fetch(layer.data);
        const geojson = await response.json();

        if (!data[category]) data[category] = [];

        data[category].push(...geojson.features);
    }

    // Add buffer to map
    map.addSource("buffer", {
        type: "geojson",
        data: {
            type: "FeatureCollection",
            features: []
        }
    });

  map.addLayer({
    id: "buffer",
    type: "fill",
    source: "buffer",
    paint: {
        "fill-color": [
            "match",
            ["get", "count"],
            1, "#6a0600",
            2, "#cf6639",
            3, "#d4b258",
            4, "#e7ed74",
            5, "#75a776",
            6, "#09570d",
            "#808080"
        ],
        "fill-opacity": 0.35
    }
});

    // Search button
    document.getElementById("search-amenities").onclick = function() {

        const lat = Number(document.getElementById("latitude").value);
        const lon = Number(document.getElementById("longitude").value);

        if (!document.getElementById("latitude").value ||
            !document.getElementById("longitude").value ||
            lat < -90 || lat > 90 || lon < -180 || lon > 180) {
            alert("Enter valid coordinates.");
            return;
        }

        // Create 1 km buffer
        const point = turf.point([lon, lat]);
        const buffer = turf.buffer(point, 1, { units: "kilometers" });

        // Count categories present
        let count = 0;

        for (const category of categories) {

            const found = (data[category] || []).some(feature =>
                turf.booleanIntersects(feature, buffer)
            );

            if (found) count++;
        }

        // Display buffer
        map.getSource("buffer").setData({
            type: "FeatureCollection",
            features: [buffer]
        });

        map.flyTo({
            center: [lon, lat],
            zoom: 13
        });

        // Display category count
        document.getElementById("amenity-results").textContent =
            count + " of 6 amenity categories found within 1 km.";
    };
}
