
export function addAmenityBuffer(map, config) {
    const turf = window.turf;

    const categories = [
        "restaurants",
        "cafes",
        "parks",
        "libraries",
        "community_centers",
        "bars"
    ];

    const data = {};
    let enabled = false;

    let bufferData = {
        type: "FeatureCollection",
        features: []
    };

    function getCategory(layerId) {
        const id = layerId
            .toLowerCase()
            .replace(/^vancouver_/, "")
            .replace(/^montreal_/, "");

        if (id.endsWith("community_centers")) return "community_centers";
        if (id.endsWith("restaurants")) return "restaurants";
        if (id.endsWith("libraries")) return "libraries";
        if (id.endsWith("cafes")) return "cafes";
        if (id.endsWith("parks")) return "parks";
        if (id.endsWith("bars") || id.endsWith("bars_pubs")) return "bars";

        return null;
    }

    function ensureLayers() {
        if (!map.isStyleLoaded()) return;

        if (!map.getSource("amenity-buffer")) {
            map.addSource("amenity-buffer", {
                type: "geojson",
                data: bufferData
            });
        }

        if (!map.getLayer("amenity-buffer-fill")) {
            map.addLayer({
                id: "amenity-buffer-fill",
                type: "fill",
                source: "amenity-buffer",
                paint: {
                    "fill-color": ["get", "color"],
                    "fill-opacity": 0.4
                }
            });
        }

        if (!map.getLayer("amenity-buffer-outline")) {
            map.addLayer({
                id: "amenity-buffer-outline",
                type: "line",
                source: "amenity-buffer",
                paint: {
                    "line-color": "#333333",
                    "line-width": 2
                }
            });
        }
    }

    function updateBufferData() {
        const source = map.getSource("amenity-buffer");

        if (source) {
            source.setData(bufferData);
        }
    }

    function clearBuffer() {
        bufferData = {
            type: "FeatureCollection",
            features: []
        };

        updateBufferData();
    }

    async function loadData() {
        for (const layer of config.layers) {
            const category = getCategory(layer.id);

            if (!category || !layer.data) continue;

            try {
                const response = await fetch(layer.data);

                if (!response.ok) {
                    throw new Error("Could not load " + layer.data);
                }

                const geojson = await response.json();

                if (!data[category]) {
                    data[category] = [];
                }

                if (geojson.features) {
                    data[category].push(...geojson.features);
                }

            } catch (error) {
                console.error("Amenity data loading error:", layer.id, error);
            }
        }
    }

    function categoryHasAmenity(category, buffer) {
        const features = data[category] || [];

        for (const feature of features) {
            if (!feature.geometry) continue;

            const type = feature.geometry.type;

            try {
                if (type === "Point") {
                    if (turf.booleanPointInPolygon(feature, buffer)) {
                        return true;
                    }
                }

                else if (type === "MultiPoint") {
                    const points = feature.geometry.coordinates;

                    for (const coordinates of points) {
                        const point = turf.point(coordinates);

                        if (turf.booleanPointInPolygon(point, buffer)) {
                            return true;
                        }
                    }
                }

                else {
                    if (turf.booleanIntersects(feature, buffer)) {
                        return true;
                    }
                }

            } catch (error) {
                console.warn("Skipped an amenity feature:", error);
            }
        }

        return false;
    }

    function handleMouseMove(event) {
        if (!enabled || !turf) return;

        const point = turf.point([
            event.lngLat.lng,
            event.lngLat.lat
        ]);

        const buffer = turf.buffer(point, 1, {
            units: "kilometers"
        });

        let diversity = 0;

        categories.forEach(category => {
            if (categoryHasAmenity(category, buffer)) {
                diversity++;
            }
        });

        let color;

        if (diversity <= 1) {
            color = "#D73027";
        } else if (diversity <= 3) {
            color = "#FC8D59";
        } else if (diversity <= 5) {
            color = "#FEE08B";
        } else {
            color = "#1A9850";
        }

        buffer.properties = {
            color: color,
            diversity: diversity
        };

        bufferData = {
            type: "FeatureCollection",
            features: [buffer]
        };

        updateBufferData();
    }

    // Create the buffer layers and restore them after a style change.
    map.on("style.load", ensureLayers);
    ensureLayers();

    // Load all amenity files.
    loadData();

    // Follow the mouse.
    map.on("mousemove", handleMouseMove);

    // Clear the circle when the mouse leaves the map.
    map.getCanvasContainer().addEventListener("mouseleave", clearBuffer);

    // This function is called by index.html when chapters change.
    return function(active) {
        enabled = active === true;

        if (!enabled) {
            clearBuffer();
        }
    };
}
