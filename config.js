var config = {
    // The basemap style. OpenFreeMap's styles need no account and no key.
    style: "./basemap.json",

    // A marker at the centre of each chapter's view
     //showMarkers: true,
   // markerColor: "#3FB1CE",

    // A small overview map in one corner
  //  inset: true,
//    insetStyle: "https://tiles.openfreemap.org/styles/positron",
  //  insetPosition: "bottom-right", // "top-left", "top-right", "bottom-left" or "bottom-right"
  //  insetZoom: 3,
  //  insetOptions: {
 //       markerColor: "orange"
//    },

    // The colour of the story panels: "light" or "dark"
    theme: "light",

    // 3D terrain (off here)
    use3dTerrain: false,

    // Move through the chapters by itself (off here)
    auto: false,

    title: "Vitality of Canadian Cities: Montreal vs. Vancouver",
    subtitle: "",
    byline: "Lillian Cadwell, Eden McClellan Bodkins, and Jocelyn Lenarcic",
    footer: "Data: <a href='https://github.com/UBCGeodata/ubc-geospatial-opendata' target='_blank'>UBC Geodata</a>. Imagery: EOxCloudless <a href='https://cloudless.eox.at' target='_blank'>https://cloudless.eox.at</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024). Elevation (chapter four): Terrain Tiles, accessed on 29 October 2026 from <a href='https://registry.opendata.aws/terrain-tiles' target='_blank'>https://registry.opendata.aws/terrain-tiles</a>. Videos: Musqueam Indian Band (chapter five) and Metro Vancouver (chapter six), on Vimeo. Basemap: <a href='https://openfreemap.org/' target='_blank'>OpenFreeMap</a>, <a href='https://openmaptiles.org/' target='_blank'>OpenMapTiles</a>, © <a href='https://www.openstreetmap.org/copyright' target='_blank'>OpenStreetMap contributors</a>. Created using the <a href='https://github.com/opengeos/maplibre-gl-storymaps' target='_blank'>MapLibre Storytelling</a> template, inspired by <a href='https://github.com/mapbox/storytelling' target='_blank'>Mapbox Storytelling</a>.",

    // The layers your story can show. Each layer starts invisible.
    // A chapter shows a layer when the layer's id is in the chapter's show list.
    layers: [
            { id: "cities",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/van_montreal.geojson",
            paint: { 'circle-color':'#F28C28','circle-opacity': 0.6},
    
        },
        { id: "vancouver_bars",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_bars_pubs.geojson",
            paint: {'circle-radius': 3,'circle-color': '#097969','circle-opacity': 0.3},
          
        },
        { id: "vancouver_cafes",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_cafes.geojson",
            paint: {'circle-radius': 3,'circle-color':'#7A4BB3','circle-opacity': 0.3},
      
        },
         { id: "vancouver_libraries",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_libraries.geojson",
            paint: {'circle-radius': 3, 'circle-color':'#6699CC','circle-opacity': 0.3},
         
        },
        { id: "vancouver_community_centers",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_community_centers.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#DB7093','circle-opacity': 0.3},
      
        },
          { id: "vancouver_parks",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_parks.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#4F7942','circle-opacity': 0.3},
      
        },
        { id: "vancouver_restaurants",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_restaurants.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#ED7B00','circle-opacity': 0.3},
      
        },
        { id: "montreal_bars_pubs",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_bars_pubs.geojson",
            paint: {'circle-radius': 3, 'circle-color':'#097969','circle-opacity': 0.3},
          
        },
         { id: "montreal_cafes",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_cafes.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#7A4BB3','circle-opacity': 0.3},
           
        },
        { id: "montreal_libraries",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_libraries.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#6699CC','circle-opacity': 0.3},
            
        },
        { id: "montreal_community_centers",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_community_centers.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#DB7093','circle-opacity': 0.3},
          
        },
         { id: "montreal_parks",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#4F7942','circle-opacity': 0.3},
          
        },
        { id: "montreal_restaurants",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_restaurants.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#ED7B00','circle-opacity': 0.3},
      
        },
        { id: "vancouver_population_density",
            type: "fill",
            popup: ["CTUID", "Density_2021"],
            outline: true,
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/Vancouver_Population_Density_Clipped.geojson",
            paint: { 'fill-color': ['step',['get', 'Density_2021'], '#FEE5D9', 

                                      2000, '#FCBBA1',
                                      5000, '#FC9272',
                                      10000, '#DE2D26',
                                      20000, '#800000', ], 'fill-opacity':.6, 'fill-outline-color': '#808080'},
        },
        { id: "montreal_population_density",
            type: "fill",
            popup: ["Montreal_Population_Density_Final_CTUID", "Montreal_Population_Density_Final_Density_2021"],
            outline: true,
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/Montreal_Population_Density_Clipped.geojson",
            paint: { 'fill-color': ['step',['get', 'Montreal_Population_Density_Final_Density_2021'], '#FEE5D9', 

                                      2000, '#FCBBA1',
                                      5000, '#FC9272',
                                      10000, '#DE2D26',
                                      20000, '#800000', ], 'fill-opacity':.6, 'fill-outline-color': '#808080'},
      
        },

        
      //  { id: "vancouver_count_bar",
     //       type: "fill",
     //       data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/barscount.geojson",
      //      paint: { 'fill-color': ['step',['get', 'NUMPOINTS'], '#ffffcc', 

     //                                 5, '#c2e699',
      //                                10, '#78c679',
      //                                 15, '#31a354',
      //                                 20, '#006837'], 'fill-opacity':.6, 'fill-outline-color': '#000000'},
         
   //     },
         { id: "vancouver_rating",
            type: "fill",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_rating.geojson",
            paint: { 'fill-color': ['step',['get', 'count'], '#480700', 

                                      1, '#6a0600',
                                       2, '#cf6639',
                                       3, '#d4b258',
                                   4, '#e7ed74', 
                                   5, '#75a776', 
                                   6, '#09570d'], 'fill-opacity':.6, 'fill-outline-color': '#000000'},
         
        },
            { id: "montreal_rating",
            type: "fill",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_rating.geojson",
            paint: { 'fill-color': ['step',['get', 'count'], '#480700', 

                                      1, '#6a0600',
                                       2, '#cf6639',
                                       3, '#d4b258',
                                   4, '#e7ed74', 
                                   5, '#75a776', 
                                   6, '#09570d'], 'fill-opacity':.6, 'fill-outline-color': '#000000'},
         
        },
    ],

    // The chapters, in the order a reader scrolls through them
    chapters: [
        {
    alignment: "left",
    title: "",
    description: "<strong>Introduction</strong><br><br>Around 50% of the world's population lives within urban areas, and this share is expected to increase to almost 70% by 2050 (United Nations, 2018). Understanding what makes a safe and happy urban environment is critical to the development of successful cities (Mouratidis & Delclòs-Alió, 2026). Urban vitality, or the liveliness of a city, has often been considered a key factor in urban development. The concept was most famously examined in Jane Jacobs’ <em>The Death and Life of Great American Cities</em>. According to Jacobs, city vitality is defined by the presence and magnitude of human activity, the diversity of activities, and the stability of activities over time (Dogan & Lee, 2024). Further studies have found population density, proximity to the city center, and access to amenities positively correlated with urban vitality (Mouratidis & Delclòs-Alió, 2026). The physical design of a city and the presence, or lack thereof, of these activities can greatly impact urban vitality.<br><br>While research has previously theorized the causes and effects of urban vitality, little has been explored within a Canadian context. By understanding how Canadian cities are designed, physical improvements can be made to improve the liveliness of these urban spaces. This analysis aims to compare the physical design and diversity of two Canadian cities: Montreal and Vancouver. The urban fabric of these cities is substantially different, and a higher percentage of Montreal residents report a high life satisfaction. 41.4% of Vancouverites report a high life satisfaction compared to 49.6% of those in Montreal (Government of Canada, n.d.). While life satisfaction does not directly correlate with urban vitality, it points to significant differences between the two cities.", 
    location: { center: [-112.448677, 55.062662], zoom: 3, pitch: 0, bearing: 0 },
    show: ["cities"]
},
{
    alignment: "left",
    title: "Vancouver Population Density",
    description: "description.",
    location: {center: [-123.133008, 49.250170], zoom: 11, pitch: 0, bearing: 0
    },
    legend: [
        { color: "#FEE5D9", label: "Under 2,500" },
        { color: "#FCBBA1", label: "2,500–4,999" },
        { color: "#FC9272", label: "5,000–9,999" },
        { color: "#DE2D26", label: "10,000–19,999" },
        { color: "#800000", label: "20,000 and above" }
    ],
    show: {"vancouver_population_density": 0.6},
    exploreAllowed: true,
},
{
    alignment: "left",
    title: "Montreal Population Density",
    description: "description",
    location: {center: [-73.57, 45.50], zoom: 11, pitch: 0, bearing: 0 
    },
    legend: [
        { color: "#FEE5D9", label: "Under 2,500" },
        { color: "#FCBBA1", label: "2,500–4,999" },
        { color: "#FC9272", label: "5,000–9,999" },
        { color: "#DE2D26", label: "10,000–19,999" },
        { color: "#800000", label: "20,000 and above" }
    ],
    show: {"montreal_population_density": 0.6},
    exploreAllowed: true,
},
        {
            alignment: "left",
            title: "Vancouver Amenities",
            description: "This map shows the locations of various amenities across Vancouver. We selected these amenities because they are everyday places where people gather. Together, they represent a variety of ways that people socialize and draw people in at different times of day. A diverse mix of these types of amenities in close proximity is a core driver of urban vitality (Liu et al., 2025).",
             image: "./images/vancouver.webp",
            location: { center: [-123.133008,49.250170], zoom: 11, pitch: 0, bearing: 0 },
            // The legend: the colours of the landuse layer's paint, with their meaning
            legend: [
             { color: "#7A4BB3", label: "Cafes" },
               { color: "#097969", label: "Bars and Pubs" },
                { color: "#6699CC", label: "Libraries" },
                 { color: "#DB7093", label: "Community Center" },
                 { color: "#ED7B00", label: "Restaurants" },
                  { color: "#4F7942", label: "Parks" },
         //       { color: "#7570b3", label: "2050" },
         //       { color: "#e7298a", label: "Future 2050+" }
      ],
            // The layer landuse, at opacity 0.6. (show: ["landuse"] would show it fully.)
            show: {"vancouver_restaurants":.6, "vancouver_bars": .6 , "vancouver_cafes":.6 , "vancouver_libraries":.6 , "vancouver_community_centers": .6, "vancouver_parks": .6},
            exploreAllowed: true,
            // The reader can move and zoom the map in this chapter
        },

         {
            alignment: "left",
            title: "Montreal Amenities",
            description: "We mapped the same six amenities in Montreal to compare how they are distributed across the city. Amenities like these make a place more attractive and livable for residents, workers and visitors (Taecharungroj & Ntounis, 2025), but how they are distributed significantly affects urban vitality. Cities with amenities concentrated in several central locations, rather than a single core, are often more vibrant. ",
            image: "./images/montreal.jpg",
            location: { center: [-73.57, 45.50], zoom: 11, pitch: 0, bearing: 0 },
            // The legend: the colours of the landuse layer's paint, with their meaning
            legend: [
             { color: "#7A4BB3", label: "Cafes" },
               { color: "#097969", label: "Bars and Pubs" },
                { color: "#6699CC", label: "Libraries" },
                  { color: "#DB7093", label: "Community Center" },
                 { color: "#ED7B00", label: "Restaurants" },
                  { color: "#4F7942", label: "Parks" },
         //       { color: "#7570b3", label: "2050" },
         //       { color: "#e7298a", label: "Future 2050+" }
      ],
            // The layer landuse, at opacity 0.6. (show: ["landuse"] would show it fully.)
            show: [ "montreal_bars_pubs", "montreal_cafes", "montreal_libraries", "montreal_community_centers", "montreal_restaurants", "montreal_parks"],
            exploreAllowed: true,
            // The reader can move and zoom the map in this chapter
        },
              {
    alignment: "left",
    title: "Vancouver Ammenity Density Score",
    description: "Each census tract is colored by how many of the six amenity types it contains. A score of 6 means the tract has at least one of each.",
    location: { center: [-123.133008,49.250170], zoom: 11, pitch: 0, bearing: 0 },
     legend: [
        { color: "#6a0600", label: "1 of 6 amenity types" },
        { color: "#cf6639", label: "2 of 6" },
        { color: "#d4b258", label: "3 of 6" },
        { color: "#e7ed74", label: "4 of 6" },
        { color: "#75a776", label: "5 of 6" },
        { color: "#09570d", label: "6 of 6 (all types)" }
    ],
    show: {"vancouver_rating": .8},
    exploreAllowed: true,
},
                    {
    alignment: "left",
    title: "Montreal Ammenity Density Score",
    description: "Each census tract is colored by how many of the six amenity types it contains. A score of 6 means the tract has at least one of each",
    location: { center: [-73.57, 45.5], zoom: 11, pitch: 0, bearing: 0 },
      legend: [
        { color: "#6a0600", label: "1 of 6 amenity types" },
        { color: "#cf6639", label: "2 of 6" },
        { color: "#d4b258", label: "3 of 6" },
        { color: "#e7ed74", label: "4 of 6" },
        { color: "#75a776", label: "5 of 6" },
        { color: "#09570d", label: "6 of 6 (all types)" }
    ],
    show: {"montreal_rating": .8},
                   exploreAllowed: true,
},
        {
            alignment: "center",
            title: "Toward the water, from above",
            description: "Chapter three. The map changes to a second style: satellite imagery with place names on top. If you scroll back up, the map changes back to the first style. The imagery is made from many satellite pictures from 2024.",
            location: { center: [-123.2639, 49.2670], zoom: 14, pitch: 30, bearing: 40 },
            // This chapter's own style, in place of the style at the top
            style: "./satellite-style.json"
        },
        {
            alignment: "left",
            title: "Elevation and the colours of the imagery",
            description: "Chapter four. This chapter uses the same satellite style as chapter three. The chart below is calculated from the map's view. Each row of the chart is a range of elevation. The colours in a row are the most common colours of the imagery at that elevation. Each colour in a row is clearly different from the others.",
            location: { center: [-123.2580, 49.2690], zoom: 14.5, pitch: 0, bearing: 0 },
            style: "./satellite-style.json",
            exploreAllowed: true,
            showMarker: false,
            // Another web page, shown in the panel
            embed: "./elevation-colours.html",
            embedHeight: 150,
            descriptionAfter: "Move the mouse over the elevation of a row. The map turns almost white outside that range of elevation. Move the mouse over a colour. Only the pixels close to that colour, at that elevation, keep their colour. The chart then shows the hex code of that colour, for example #4a5d3b. On a touch screen, tap an elevation or a colour. Drag the slider to change the saturation of the imagery on the map and in the chart. Saturation is how strong the colours are. The slider starts at +60 %, so the colours are stronger than in chapters three, five and six. In this chapter, you can also drag the map and zoom with the + and − buttons. The chart then changes."
        },
        {
            alignment: "left",
            title: "The Musqueam Declaration",
            description: "Chapter five. In 1976, Musqueam Elders and leaders signed the Musqueam Declaration. In it, the Musqueam people declare that they “hold aboriginal title to our land”. On 10 June 2026, Musqueam marked the Declaration's 50th anniversary. The map's view includes the lands and waters that the Declaration describes, from Howe Sound to the south bank of the Fraser River and out to the centre of Georgia Strait.",
            location: { center: [-123.1996, 49.2303], zoom: 9.3, pitch: 0, bearing: 0 },
            style: "./satellite-style.json",
            showMarker: false,
            showInset: false,
            // A video from Vimeo, shown in the panel
            embed: "https://player.vimeo.com/video/1200153323?dnt=1",
            embedHeight: 215,
            descriptionAfter: "Video: Musqueam Indian Band, <i>Celebrating The 50th Anniversary Of The Musqueam Declaration</i> (2026). Read more on Musqueam's page about <a href='https://www.musqueam.bc.ca/celebrating-the-50th-anniversary-of-the-musqueam-declaration/' target='_blank'>the 50th anniversary</a>, or read <a href='https://www.musqueam.bc.ca/wp-content/uploads/2018/06/musqueam_declaration.pdf' target='_blank'>the Declaration</a> (PDF)."
        },
        {
            alignment: "right",
            title: "Pacific Spirit Regional Park",
            description: "Chapter six. Pacific Spirit Regional Park lies between the campus and the City of Vancouver. Its forests, bog, creeks and beaches are habitat for many plants and animals.",
            location: { center: [-123.2295, 49.2575], zoom: 12.6, pitch: 0, bearing: 0 },
            style: "./satellite-style.json",
            showMarker: false,
            embed: "https://player.vimeo.com/video/490043811?h=45151a6105",
            embedHeight: 215,
            descriptionAfter: "Video: Metro Vancouver, <i>Pacific Spirit Regional Park Profile</i> (2020)."
        }
    ]
};

// Your own functions go below this line (see "Run your own code at a chapter" in README.md).
