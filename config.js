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
            paint: { 'circle-color':'#F28C28','circle-opacity': 0.6, 'circle-radius': 10 },
    
        },
         { id: "vancouver_restaurants",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_restaurants.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#ED7B00','circle-opacity': 0.3},
      popup: ["name"],
        },
        { id: "vancouver_cafes",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_cafes.geojson",
            paint: {'circle-radius': 3,'circle-color':'#7A4BB3','circle-opacity': 0.3},
       popup: ["name"],
        },
          { id: "vancouver_libraries",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_libraries.geojson",
            paint: {'circle-radius': 3, 'circle-color':'#6699CC','circle-opacity': 0.3},
            popup: ["name"],
        },

          { id: "vancouver_community_centers",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_community_centers.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#DB7093','circle-opacity': 0.3},
       popup: ["name"],
        },
        
          { id: "vancouver_parks",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_parks.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#4F7942','circle-opacity': 0.3},
       popup: ["name"],
        },
       
        { id: "vancouver_bars",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/vancouver_bars_pubs.geojson",
            paint: {'circle-radius': 3,'circle-color': '#097969','circle-opacity': 0.3},
           popup: ["name"],
        },
        
        { id: "montreal_bars_pubs",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_bars_pubs.geojson",
            paint: {'circle-radius': 3, 'circle-color':'#097969','circle-opacity': 0.3},
          popup: ["name"],
        },
         { id: "montreal_cafes",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_cafes.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#7A4BB3','circle-opacity': 0.3},
           popup: ["name"],
        },
        { id: "montreal_libraries",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_libraries.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#6699CC','circle-opacity': 0.3},
            popup: ["name"],
        },
        { id: "montreal_community_centers",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_community_centers.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#DB7093','circle-opacity': 0.3},
          popup: ["name"],
        },
         { id: "montreal_parks",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#4F7942','circle-opacity': 0.3},
          popup: ["name"],
        },
        { id: "montreal_restaurants",
            type: "circle",
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/montreal_restaurants.geojson",
            paint: { 'circle-radius': 3,'circle-color':'#ED7B00','circle-opacity': 0.3},
      popup: ["name"],
        },
        { id: "vancouver_population_density",
            type: "fill",
            popup: ["Density_Label"],
            outline: true,
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/Vancouver_Popu_FeaturesToJSO1.geojson",
            paint: { 'fill-color': ['step',['get', 'Density_2021'], '#FEE5D9', 

                                      2000, '#FCBBA1',
                                      5000, '#FC9272',
                                      10000, '#DE2D26',
                                      20000, '#800000', ], 'fill-opacity':.6, 'fill-outline-color': '#808080'},
        },
        { id: "montreal_population_density",
            type: "fill",
            popup: ["Density_Label"],
            outline: true,
            data: "https://raw.githubusercontent.com/Final-Project-GEOS-472/VancouverVsMontrealStoryMap/refs/heads/main/Montreal_Popul_FeaturesToJSO.geojson",
            paint: { 'fill-color': ['step',['get', 'Montreal_Population_Density_Final_Density_2021'], '#FEE5D9', 

                                      2000, '#FCBBA1',
                                      5000, '#FC9272',
                                      10000, '#DE2D26',
                                      20000, '#800000', ], 'fill-opacity':.6, 'fill-outline-color': '#808080'},
      
        },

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
    alignment: "center",
    title: "",
    description: "<strong>Introduction</strong><br><br>Around 50% of the world's population lives within urban areas, and this share is expected to increase to almost 70% by 2050 (United Nations, 2018). Understanding what makes a safe and happy urban environment is critical to the development of successful cities (Mouratidis & Delclòs-Alió, 2026). Urban vitality, or the liveliness of a city, has often been considered a key factor in urban development. The concept was most famously examined in Jane Jacobs’ <em>The Death and Life of Great American Cities</em>. According to Jacobs, city vitality is defined by the presence and magnitude of human activity, the diversity of activities, and the stability of activities over time (Dogan & Lee, 2024). Further studies have found population density, proximity to the city center, and access to amenities positively correlated with urban vitality (Mouratidis & Delclòs-Alió, 2026). The physical design of a city and the presence, or lack thereof, of these activities can greatly impact urban vitality.<br><br>While research has previously theorized the causes and effects of urban vitality, little has been explored within a Canadian context. By understanding how Canadian cities are designed, physical improvements can be made to improve the liveliness of these urban spaces. This analysis aims to compare the physical design and diversity of two Canadian cities: Montreal and Vancouver. The urban fabric of these cities is substantially different, and a higher percentage of Montreal residents report a high life satisfaction. 41.4% of Vancouverites report a high life satisfaction compared to 49.6% of those in Montreal (Government of Canada, n.d.). While life satisfaction does not directly correlate with urban vitality, it points to significant differences between the two cities.", 
    location: { center: [-112.448677, 55.062662], zoom: 3, pitch: 0, bearing: 0 },
    show: ["cities"]
},
{
    alignment: "left",
    title: "Vancouver Population Density",
    description: "The census tracts with the highest population densities are located primarily in Vancouver’s downtown core, along False Creek, while lower population densities are located on the outskirts of downtown in South and West Vancouver. The higher population densities present in the downtown core benefit the vitality of the city. Research has positively correlated higher population densities in Vancouver, among other cities in Canada, with increased economic vitality, accessibility and social diversity (Martino et al., 2021). Areas with higher population densities tend to naturally concentrate people, businesses and services into smaller geographical areas, creating increased opportunity for social interaction, accessible gathering points and the purchasing of goods (Kopczewska et al., 2024). This is prevalent in Vancouver's False Creek neighborhood where the close proximity of residents, combined with shared courtyards, pedestrian oriented pathways and accessible gathering spaces, creates opportunities for social encounters. The concentration of residents within the downtown core thus contributes to urban vitality by creating a lively environment full of human activity (Li et al., 2025).",
    location: {center: [-123.195351, 49.259477], zoom: 11, pitch: 0, bearing: 0
    },
    legend: [
        { color: "#FEE5D9", label: "Under 2,500 people/km²" },
        { color: "#FCBBA1", label: "2,500–4,999 people/km" },
        { color: "#FC9272", label: "5,000–9,999 people/km " },
        { color: "#DE2D26", label: "10,000–19,999 people/km" },
        { color: "#800000", label: "> 20,000 people/km"  }
    ],
    show: {"vancouver_population_density": 0.6},
    exploreAllowed: true,
},
{
    alignment: "right",
    title: "Montreal Population Density",
    description: "The spatial distribution of densely populated areas across Montreal differs from Vancouver in that high density areas extend past the downtown core. Research conducted in Montreal found that areas with adequate accessibility to green spaces, grocery stores and pharmacies had an average population density of 8,200 people/km² compared to those lacking access to those amenities (Chavez et al., 2025, 613). The presence of densely populated residential neighborhoods throughout Montreal creates demand to support businesses, services and recreational spaces outside the downtown core and throughout the whole city. A study conducted on the city of Montreal determined that residents of more densely populated areas were more likely to use public spaces for interaction (Vever, 2012, p. 7) than those living in low density areas. Everyday activities such as walking to the grocery store, getting coffee or going to a restaurant facilitated these interactions between community members fostering vitality. In addition, the pedestrianization of Wellington Street in Montreal's Verdun neighborhood created a livelier environment for residents with the introduction of patios, public seating and recreational spaces into the street. These features compared with the high density of the surrounding neighborhood, support a vibrant community environment full of human interaction and activity (McGill University, 2026). Ultimately, the broader spatial distribution of high density neighborhoods across Montreal allows for the efforts of population density to extend beyond the downtown core, contributing to stronger vitality throughout the city.",
    location: {center: [-73.548115, 45.554977], zoom: 10, pitch: 0, bearing: 0 
    },
    legend: [
        { color: "#FEE5D9", label: "Under 2,500 people/km²" },
        { color: "#FCBBA1", label: "2,500–4,999 people/km²" },
        { color: "#FC9272", label: "5,000–9,999 people/km²" },
        { color: "#DE2D26", label: "10,000–19,999 people/km²" },
        { color: "#800000", label: "> 20,000 people/km²" }
    ],
    show: {"montreal_population_density": 0.6},
    exploreAllowed: true,
},
     {
    alignment: "left",
    title: "Vancouver Amenities",
    description: "This map shows the locations of various amenities across Vancouver. We selected these amenities because they are everyday places where people gather. Together, they represent a variety of ways that people socialize and draw people in at different times of day. A diverse mix of these types of amenities in close proximity is a core driver of urban vitality (Liu et al., 2025).",
    image: "./images/vancouver.webp",
    location: { center: [-123.195351, 49.259477], zoom: 11, pitch: 0, bearing: 0 },
    // The legend: the colours of the amenity layers, with their meaning
    legend: [
        { color: "#7A4BB3", label: "Cafes" },
        { color: "#097969", label: "Bars and Pubs" },
        { color: "#6699CC", label: "Libraries" },
        { color: "#DB7093", label: "Community Center" },
        { color: "#ED7B00", label: "Restaurants" },
        { color: "#4F7942", label: "Parks" },
    ],
    show: {"vancouver_restaurants": .6, "vancouver_bars": .6, "vancouver_cafes": .6, "vancouver_libraries": .6, "vancouver_community_centers": .6, "vancouver_parks": .6},
    exploreAllowed: true,
},
   
              {
    alignment: "left",
    title: "Vancouver Ammenity Density Score",
    description: "Each census tract is colored by how many of the six amenity types it contains. A score of 6 means the tract has at least one of each.",
    location: { center: [-123.195351, 49.259477], zoom: 11, pitch: 0, bearing: 0 },
     legend: [
        { color: "#6a0600", label: "1 of 6 amenity types" },
        { color: "#cf6639", label: "2 of 6" },
        { color: "#d4b258", label: "3 of 6" },
        { color: "#e7ed74", label: "4 of 6" },
        { color: "#75a776", label: "5 of 6" },
        { color: "#09570d", label: "6 of 6 (all types)" }
    ],
    show: {"vancouver_rating": .8},
    showAmenitySearch: false,
    exploreAllowed: true,
},
    
       {
    alignment: "right",
    title: "Montreal Amenities",
    description: "We mapped the same six amenities in Montreal to compare how they are distributed across the city. Amenities like these make a place more attractive and livable for residents, workers and visitors (Taecharungroj & Ntounis, 2025), but how they are distributed significantly affects urban vitality. Cities with amenities concentrated in several central locations, rather than a single core, are often more vibrant.<br><br>", 
    image: "./images/montreal.jpg",
    location: { center: [-73.548115, 45.554977], zoom: 10, pitch: 0, bearing: 0 },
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
            show: {"montreal_bars_pubs" : .6, "montreal_cafes" : .6, "montreal_libraries" : .6, "montreal_community_centers" : .6, "montreal_restaurants" : .6, "montreal_parks" : .6},
            exploreAllowed: true,
             showAmenitySearch: false,
            // The reader can move and zoom the map in this chapter
        },

{
    alignment: "right",
    title: "Montreal Ammenity Density Score",
    description: "Each census tract is colored by how many of the six amenity types it contains. A score of 6 means the tract has at least one of each",
    location: { center: [-73.548115, 45.554977], zoom: 10, pitch: 0, bearing: 0 },
      legend: [
        { color: "#6a0600", label: "1 of 6 amenity types" },
        { color: "#cf6639", label: "2 of 6" },
        { color: "#d4b258", label: "3 of 6" },
        { color: "#e7ed74", label: "4 of 6" },
        { color: "#75a776", label: "5 of 6" },
        { color: "#09570d", label: "6 of 6 (all types)" }
    ],
    show: {"montreal_rating": .8},
    showAmenitySearch: false,
                   exploreAllowed: true,
},
         
           {
    alignment: "right",
    title: "Exploring Your Own Neighborhood",
    description: "While the census tract ratings provide some understanding of the diversity of amenities, they are limited by the census boundaries. This tool provides a different look at the range of amenities in an area. The 1 km buffer (which represents approximately a 10 minute walk) shows how many of the amenity types are within that area. Enter the latitude and longitude of either city to display this buffer showing the diversity. If you do not know the coordinates, you can use <a href='https://www.gps-coordinates.net/' target='_blank'>this website</a> to find them.",
    location: { center: [-112.448677, 55.062662], zoom: 3, pitch: 0, bearing: 0 },
    show: {"vancouver_restaurants": .6, "vancouver_bars": .6, "vancouver_cafes": .6, "vancouver_libraries": .6, "vancouver_community_centers": .6, "vancouver_parks": .6, "montreal_bars_pubs": .6, "montreal_cafes": .6, "montreal_libraries": .6, "montreal_community_centers": .6, "montreal_restaurants": .6, "montreal_parks": .6},
    showAmenitySearch: true,
    exploreAllowed: true,
},
        
{
    alignment: "center",
    title: "How Do the Cities Compare?",
    image: "./images/amenity_distribution.png",
    description: "Because Montreal has a greater population and thus far more census tracts than Vancouver (484 vs. 127), we decided to compare the <em>share</em> of tracts at each score rather than raw counts.<br><br>" +
        "In general, Vancouver scored higher across the distribution. Its median tract contains 4 of the 6 amenity types, compared with 3 in Montreal. 55.9% of Vancouver tracts have at least four types, compared with 28.3% in Montreal. Tracts with all six types are rare in both cities, so most of the difference lies in the middle of the distribution rather than at the top.<br><br>" +
        "This suggests that, by this measure, a typical Vancouver tract offers a more varied mix of everyday amenities. Research suggests that a diverse mix of activities in close proximity supports urban vitality (Dogan & Lee, 2024), so this is one sign of vitality in Vancouver's neighborhoods. However, this does not mean Vancouver is the more vital city overall, since our score captures only one dimension of vitality.<br><br>" +
        "<strong>Limitations</strong><br>" +
        "This score records how many of the six amenity types a census tract contains. However, tract size varies greatly, with smaller tracts having less room to hold every amenity type, even though some of the missing amenities may be located just outside the boundary and within easy walking distance. A tract can therefore score lower than the experience of living there would suggest. The neighborhood tool in the previous chapter reduces this problem by using a fixed 1 km buffer, so every location is measured over the same area.<br><br>" +
        "Our project explores only what makes a city lively, not what makes it livable, as we did not account for other factors that shape livability, such as affordability or public transit.",
    location: { center: [-112.448677, 55.062662], zoom: 3, pitch: 0, bearing: 0 },
    show: ["cities"],
    exploreAllowed: true,

},
        
{
    alignment: "left",
    title: "Conclusion",
    image: "",
    description: "Our comparison suggests that Vancouver’s neighborhoods offer a more varied mix of everyday amenities than Montreal’s as a greater percentage of Vancouver’s census tracts contain all six amenities than Montreal. Population density complicates this. In Vancouver, the most dense CTs are concentrated downtown whereas in Montreal the high population density extends beyond its downtown core. This may allow Montreal residents to experience a lively urban environment more consistently across the city, while Vancouver residents have to travel downtown to find one (Arturo et al., 2025; Vever, 2012). However, population density also carries tradeoffs. It supports social interaction and access to services (Kopczewska et al., 2024; Martino et al., 2021) but has been linked to lower housing affordability in Vancouver. This may help explain why Montreal reports higher life satisfaction scores (49.6% vs. 41.4%) than Vancouver (Government of Canada, n.d.), despite its lower amenity diversity scores.<br><br>" +
        "We made several assumptions in the creation of these maps. The census tracts determine scores and do not necessarily represent the actual spatial division of the cities, every amenity was weighted equally, and we recorded only whether an amenity type was present. The 1km buffer tool helps to reduce these limitations. Vitality also depends on the magnitude of human activity and its stability over time (Dogan & Lee, 2024), which our amenity score does not capture. Rather than identifying one city as more vibrant, these maps depict how measuring different variables will give you different results.",
    location: { center: [-112.448677, 55.062662], zoom: 3, pitch: 0, bearing: 0 },
    show: ["cities"],
    exploreAllowed: true,
},
        
{
    alignment: "center",
    title: "References",
    image: "",
    description: "Arturo, J., Chavez, J., Boisjoly, G., & Manaugh, K. (2025). Access to green and gray urban nature amenities: exploring equity in Montreal’s built environment (3rd ed., Vol. 48). Routledge. https://doi.org/10.1080/03081060.2024.2399635<br><br>" +
        "Dogan, O., & Lee, S. (2024). Jane Jacobs’s urban vitality focusing on three-facet criteria and its confluence with urban physical complexity. <em>Cities, 155</em>, 105446. https://doi.org/10.1016/j.cities.2024.105446<br><br>" +
        "Government of Canada. (2022). <em>Population and dwelling counts: Canada, provinces and territories 1</em>. StatsCan. https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810000101<br><br>" +
        "Kopczewska, K., Kubara, M., & Kopyt, M. (2024). Population density as the attractor of business to the place. <em>Scientific Reports, 14</em>(22234), 1-20. https://www.nature.com/articles/s41598-024-73341-8<br><br>" +
        "Li, D., Han, H., Wang, J., & Xiao, X. (2025). Explaining urban vitality through interpretable machine learning: A big data approach using street view images and environmental factors. MDPI. https://www.mdpi.com/2071-1050/17/11/4926<br><br>" +
        "Liu, Q., Zou, G., & Luo, Y. (2025). How the neighborhood amenity mix shapes urban vitality: An exploratory analysis from a rhythm perspective. <em>Applied Geography, 185</em>, 103807. https://doi.org/10.1016/j.apgeog.2025.103807<br><br>" +
        "Loewus, S. E. (2008). <em>Downtown living: For families?: The Vancouver, BC urban livability experience and lessons for other cities</em> (Order No. 32492563). Available from ProQuest Dissertations & Theses Global. (3323493603). Retrieved from https://www.proquest.com/dissertations-theses/downtown-living-families-vancouver-bc-urban/docview/3323493603/se-2<br><br>" +
        "Martino, N., Girling, C., & Lu, Y. (2021). Urban form and livability: Socioeconomic and built environment indicators. <em>Buildings & Cities, 2</em>(1), 220-243. https://reference-global.com/article/10.5334/bc.82<br><br>" +
        "McGill University. (2026). <em>Bieler School of Environment. Closing streets, opening communities</em>. https://www.mcgill.ca/environment/article/closing-streets-opening-communities<br><br>" +
        "Mouratidis, K., & Delclòs-Alió, X. (2026). Urban vitality versus urban livability: Does vibrancy matter for neighborhood satisfaction and neighborhood happiness? <em>Cities, 168</em>, 106473. https://doi.org/10.1016/j.cities.2025.106473<br><br>" +
        "OpenStreetMap contributors. (2026). <em>OpenStreetMap database</em> [Data set]. OpenStreetMap Foundation. openstreetmap.org<br><br>" +
        "Statistics Canada. (2021). <em>2021 Census boundary files</em>. https://www12.statcan.gc.ca/census-recensement/2021/geo/sip-pis/boundary-limites/index2021-eng.cfm?year=21<br><br>" +
        "Statistics Canada. (2025). <em>Quality of life indicators by census subdivision</em>. https://gaia.statcan.gc.ca/csge/infc/app/index-qol-en.html<br><br>" +
        "Taecharungroj, V., & Ntounis, N. (2024). What amenities drive footfall in UK town centres? A machine learning approach using OpenStreetMap data. <em>Environment and Planning B: Urban Analytics and City Science, 52</em>(6), 1291–1309. https://doi.org/10.1177/23998083241290343<br><br>" +
        "Vever, M. (2012). <em>Comprendre la sociabilité des espaces publics à travers leur potentiel piétonnier: Le cas de quatre voisinages à Montréal</em>. Institut national de la recherche scientifique (INRS). https://espace.inrs.ca/id/eprint/113/1/Vever_Marine_MA_2012.pdf",
    location: { center: [-112.448677, 55.062662], zoom: 3, pitch: 0, bearing: 0 },
    show: ["cities"],
    exploreAllowed: true,
},
        
    ]
}

// Your own functions go below this line (see "Run your own code at a chapter" in README.md).
