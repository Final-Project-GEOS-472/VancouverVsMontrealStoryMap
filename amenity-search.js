
export async function setupAmenitySearch(map, config) {

    // Load Vancouver data

    const response1 = await fetch(config.layers[1].data);
    const restaurants1 = await response1.json();

    const response2 = await fetch(config.layers[2].data);
    const cafes1 = await response2.json();

    const response3 = await fetch(config.layers[3].data);
    const libraries1 = await response3.json();

    const response4 = await fetch(config.layers[4].data);
    const centers1 = await response4.json();

    const response5 = await fetch(config.layers[5].data);
    const parks1 = await response5.json();

    const response6 = await fetch(config.layers[6].data);
    const bars1 = await response6.json();


    // Load Montreal data

    const response7 = await fetch(config.layers[7].data);
    const bars2 = await response7.json();

    const response8 = await fetch(config.layers[8].data);
    const cafes2 = await response8.json();

    const response9 = await fetch(config.layers[9].data);
    const libraries2 = await response9.json();

    const response10 = await fetch(config.layers[10].data);
    const centers2 = await response10.json();

    const response11 = await fetch(config.layers[11].data);
    const parks2 = await response11.json();

    const response12 = await fetch(config.layers[12].data);
    const restaurants2 = await response12.json();


    // Combine the two cities into six categories

    let restaurants = restaurants1.features.concat(restaurants2.features);
    let cafes = cafes1.features.concat(cafes2.features);
    let libraries = libraries1.features.concat(libraries2.features);
    let centers = centers1.features.concat(centers2.features);
    let parks = parks1.features.concat(parks2.features);
    let bars = bars1.features.concat(bars2.features);


    // Create buffer source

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

    document.getElementById("search-amenities").addEventListener("click", function() {

        const lat = Number(document.getElementById("latitude").value);
        const lon = Number(document.getElementById("longitude").value);

        if (document.getElementById("latitude").value === "" ||
            document.getElementById("longitude").value === "" ||
            lat < -90 || lat > 90 || lon < -180 || lon > 180) {

            alert("Please enter valid coordinates.");
            return;
        }


        // Create 1 km buffer

        const point = turf.point([lon, lat]);
        const buffer = turf.buffer(point, 1, { units: "kilometers" });


        // Count amenity categories

        let count = 0;

        if (restaurants.some(function(feature) {
            return turf.booleanIntersects(feature, buffer);
        })) {
            count = count + 1;
        }

        if (cafes.some(function(feature) {
            return turf.booleanIntersects(feature, buffer);
        })) {
            count = count + 1;
        }

        if (libraries.some(function(feature) {
            return turf.booleanIntersects(feature, buffer);
        })) {
            count = count + 1;
        }

        if (centers.some(function(feature) {
            return turf.booleanIntersects(feature, buffer);
        })) {
            count = count + 1;
        }

        if (parks.some(function(feature) {
            return turf.booleanIntersects(feature, buffer);
        })) {
            count = count + 1;
        }

        if (bars.some(function(feature) {
            return turf.booleanIntersects(feature, buffer);
        })) {
            count = count + 1;
        }


        // Add count to buffer

        buffer.properties = { count: count };

        map.getSource("buffer").setData({
            type: "FeatureCollection",
            features: [buffer]
        });


        // Move map to searched location

        map.flyTo({
            center: [lon, lat],
            zoom: 13
        });


        // Show results

        document.getElementById("amenity-results").textContent =
            count + " of 6 amenity categories found within 1 km.";

    });

}
