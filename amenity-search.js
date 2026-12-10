
export async function setupAmenitySearch(map, config) {

   //loads all of the data files for montreal and vancouver. this was compiled from what was learned in lab 2 and other inclass activities.
    //however, instead of taking the data from the url that is in the same doc it takes it from the layers in the config document.
    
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


    // this combines the layers into one so that way it doesnt have to search for 12 things to filter for and just has to look for 6
    
    let restaurants = restaurants1.features.concat(restaurants2.features);
    let cafes = cafes1.features.concat(cafes2.features);
    let libraries = libraries1.features.concat(libraries2.features);
    let centers = centers1.features.concat(centers2.features);
    let parks = parks1.features.concat(parks2.features);
    let bars = bars1.features.concat(bars2.features);


   //this adds the buffer source for the seleted search location

    map.addSource("buffer", {
        type: "geojson",
        data: {
            type: "FeatureCollection",
            features: []
        }
    });

//this adds the buffer layer info, which changes color based on the results 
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


    //  this adds the search buttons, as learned in class and expanded upon in lab 2
    document.getElementById("search-amenities").addEventListener("click", function() {

        const lat = Number(document.getElementById("latitude").value);
        const lon = Number(document.getElementById("longitude").value);

        //we had to add this filter so that users would need to enter a valid lat and long
        if (document.getElementById("latitude").value === "" ||
            document.getElementById("longitude").value === "" ||
            lat < -90 || lat > 90 || lon < -180 || lon > 180) {

            alert("Please enter valid coordinates.");
            return;
        }


        // this constructs the 1 km buffer around the specified point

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
