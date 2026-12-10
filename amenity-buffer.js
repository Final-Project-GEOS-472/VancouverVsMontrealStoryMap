
export async function addAmenityBuffer(map, config) {

    // Amenity categories
    const categories = [
        'restaurants',
        'cafes',
        'parks',
        'libraries',
        'community_centers',
        'bars'
    ];

    // Load amenity GeoJSON files from config.js
    const layers = config.layers.filter(layer =>
        categories.some(category =>
            layer.id.endsWith(category) ||
            (category === 'bars' && layer.id.endsWith('bars_pubs'))
        )
    );

    const data = {};

    for (const layer of layers) {
        const response = await fetch(layer.data);
        const geojson = await response.json();

        const category = layer.id
            .replace('vancouver_', '')
            .replace('montreal_', '')
            .replace('_pubs', '');

        if (!data[category]) data[category] = [];

        data[category].push(...geojson.features);
    }

    // Add the buffer circle to the map
    map.addSource('amenity-buffer', {
        type: 'geojson',
        data: {
            type: 'FeatureCollection',
            features: []
        }
    });

    map.addLayer({
        id: 'amenity-buffer-fill',
        type: 'fill',
        source: 'amenity-buffer',
        paint: {
            'fill-color': [
                'get', 'color'
            ],
            'fill-opacity': 0.45
        }
    });

    map.addLayer({
        id: 'amenity-buffer-outline',
        type: 'line',
        source: 'amenity-buffer',
        paint: {
            'line-color': '#333333',
            'line-width': 1.5
        }
    });

    // Update buffer when the mouse moves
    map.on('mousemove', function(e) {

        const point = turf.point([
            e.lngLat.lng,
            e.lngLat.lat
        ]);

        const buffer = turf.buffer(point, 1, {
            units: 'kilometers'
        });

        let diversity = 0;

        categories.forEach(category => {

            const points = turf.featureCollection(
                data[category] || []
            );

            const inside = turf.pointsWithinPolygon(
                points,
                buffer
            );

            if (inside.features.length > 0) {
                diversity++;
            }
        });

        // Choose buffer colour based on diversity
        let color;

        if (diversity <= 1) {
            color = '#D73027';
        } else if (diversity <= 3) {
            color = '#FC8D59';
        } else if (diversity <= 5) {
            color = '#FEE08B';
        } else {
            color = '#1A9850';
        }

        // Add colour to the buffer
        buffer.properties = {
            color: color,
            diversity: diversity
        };

        map.getSource('amenity-buffer').setData(buffer);
    });

    // Clear buffer when mouse leaves map
    map.on('mouseleave', function() {
        map.getSource('amenity-buffer').setData({
            type: 'FeatureCollection',
            features: []
        });
    });

}
