mapboxgl.accessToken = "pk.eyJ1IjoiYWxkcmluZ2EiLCJhIjoiY21tcWZ0NG9lMHg2YjJxcHlmaGJyMHgxOSJ9._1Mnr3B3epcvgLdV8Km75w";

const miniMap = new mapboxgl.Map({
  container: "cebu-minimap",
  style: "mapbox://styles/aldringa/cmmw6hrgl00g301rn7ez4e1v3",
  center: [123.8854, 10.3157],
  zoom: 8,
  scrollZoom: true,
});




const locations = [
  {
    id: "sirao",
    title: "Sirao Pictorial Garden",
    address: "Barangay Sirao, Cebu City, Cebu, Philippines",
    coordinates: [123.86583684907555, 10.406346539574134],
    image: "Images/SiraoImg.jpg",
    imageAlt: "Colorful flower gardens and mountain scenery at Sirao Pictorial Garden",
    categories: ["Flower Garden", "Scenic View", "Photo Spot"],
    description:
      "Sirao Pictorial Garden is a flower garden located in the highlands of Barangay Sirao, Cebu City. It is well-known for its collection of staged photo spots as well as its vivid rows of celosia and other colorful blooms. The small garden, which emphasizes photography and quick strolls, is set up as a series of flower lanes and photo backdrops against views of the mountains. With the Temple of Leah and Tops Lookout close by, Sirao is frequently included on a Highlands circuit where tourists stroll, take pictures, and take in the surroundings.",
    gallery: ["Images/Sirao(1).jpg", "Images/Sirao(2).jpg"],
  },
  {
    id: "osmena-peak",
    title: "Osmeña Peak",
    address: "Mantalongon, Dalaguete, Cebu, Philippines",
    coordinates: [123.36960024913306, 9.48617406106255],
    image: "Images/OsmenaPkIMG.jpg",
    imageAlt: "Mountain landscape at Osmeña Peak",
    categories: ["Mountain", "Hiking", "Nature"],
    description:
      "Osmeña Peak, located in Barangay Mantalongon, Dalaguete, southern Cebu, rises to approximately 1,013 meters above sea level, making it the highest point on Cebu Island. The peak offers expansive views across the Tañon Strait to Negros and, on clear days, Mount Kanlaon. It also crowns a range of jagged limestone hills with rounded, Chocolate Hills-like formations. A short trail from Mantalongon leads visitors to the rocky ridge. It's a manageable hike that's frequently done at sunrise or sunset.",
    gallery: ["Images/Osmena(1).jpg", "Images/Osmena(2).jpg"],
  },
  {
    id: "tumalog-falls",
    title: "Tumalog Falls",
    address: "Barangay Luka, Oslob, Cebu, Philippines",
    coordinates: [123.44835820998378, 9.822837310227374],
    image: "Images/TumalogFallsIMG.jpg",
    imageAlt: "Cascading water at Tumalog Falls in Oslob",
    categories: ["Waterfall", "Nature", "Sightseeing"],
    description:
      "Tumalog Falls is a waterfall in Oslob on the southern coast of Cebu Island, Philippines. It is well-known for its curtain-like cascade that empties into a crystal-clear turquoise pool after cascading down a tall, mossy limestone wall. The falls are frequently included in day trips to southern Cebu and are only a short drive from the Oslob whale shark viewing area. From the roadside, where many stop for pictures, a swim, or a refreshing break amid jungle scenery, visitors arrive at the base via a short motorbike ride or a stepped path.",
    gallery: ["Images/Tumalog(1).jpg", "Images/Tumalog(2).jpg"],
  },
  {
    id: "lapu-lapu-monument",
    title: "Lapu-Lapu Monument",
    address: "Mactan Shrine, Punta Engaño, Lapu-Lapu City, Cebu, Philippines",
    coordinates: [124.01528109227266, 10.311381056846926],
    image: "Images/LapuLapuIMG.jpg",
    imageAlt: "Lapu-Lapu Monument at the Mactan Shrine",
    categories: ["Historical Site", "Cultural Heritage", "Landmark"],
    description:
      "The bronze Lapu Lapu Monument at Mactan Shrine in Punta Engaño on Mactan Island in Lapu-Lapu City, Philippines, pays tribute to the indigenous leader Lapu-Lapu, who vanquished Ferdinand Magellan's army in the Battle of Mactan in 1521. Built in 1981, the 6-meter (20-foot) bronze statue is located next to the older Magellan Monument, a stone obelisk from 1866, in a seaside memorial park that was named a national shrine in 1969. In addition to reading the historical markers and viewing both monuments, visitors may see reenactments or commemorations that highlight the site's significance in Philippine history.",
    gallery: ["Images/Lapu(1).jpg", "Images/Lapu(2).jpg"],
  },
  {
    id: "cebu-safari",
    title: "Cebu Safari and Adventure Park",
    address: "Toril, Carmen, Cebu, Philippines",
    coordinates: [123.96144674983458, 10.588922511220774],
    image: "Images/CebuSafariIMG.jpg",
    imageAlt: "Green landscape at Cebu Safari and Adventure Park",
    categories: ["Wildlife", "Adventure", "Family Destination"],
    description:
      "Located in Northern Cebu, the Cebu Safari & Adventure Park is the top safari park in the Philippines. Hundreds of different plant and animal species find refuge there. More than a thousand animals from more than 120 different species can be found on this more than 170-hectare property. The African Savanna, Botanical Gardens, and White Lion Safari are currently the park's main attractions.",
    gallery: ["Images/Safari(1).jpg", "Images/Safari(2).jpg"],
  },
];


const locationPanel = document.getElementById("location-panel");
const panelContent = document.getElementById("location-panel-content");
const panelCloseButton = document.getElementById("location-panel-close");
const panelCloseIcon = panelCloseButton?.querySelector("i");
const panelAddress = document.getElementById("location-panel-address");
const panelTitle = document.getElementById("location-panel-title");
const panelImage = document.getElementById("location-panel-image");
const panelCategories = document.getElementById("location-panel-categories");
const panelDescription = document.getElementById("location-panel-description");
const panelGallery = document.getElementById("location-panel-gallery");

if (
  !locationPanel ||
  !panelContent ||
  !panelCloseButton ||
  !panelAddress ||
  !panelTitle ||
  !panelImage ||
  !panelCategories ||
  !panelDescription ||
  !panelGallery
) {
  console.error(
    "The location details panel could not be initialized. Check the panel markup in index.html.",
  );
} else {
  let lastActiveMarker = null;
  let activeLocation = null;

  function setPanelVisibility(isOpen) {
    locationPanel.classList.toggle("is-open", isOpen);
    panelContent.setAttribute("aria-hidden", String(!isOpen));
    panelContent.inert = !isOpen;

    panelCloseButton.setAttribute("aria-expanded", String(isOpen));
    panelCloseButton.setAttribute(
      "aria-label",
      isOpen ? "Hide location details" : "Show location details",
    );

    if (panelCloseIcon) {
      panelCloseIcon.classList.toggle("bi-chevron-left", isOpen);
      panelCloseIcon.classList.toggle("bi-chevron-right", !isOpen);
    }
  }

  function openLocationPanel(location, markerElement) {
    panelAddress.textContent = location.address;
    panelTitle.textContent = location.title;
    panelDescription.textContent = location.description;

    
    panelImage.src = location.image;
    panelImage.alt = location.imageAlt || `${location.title} photo`;
    panelImage.onerror = () => {
      panelImage.onerror = null;
      panelImage.alt = `Image not found for ${location.title}`;
    };

    
    panelCategories.replaceChildren();
    location.categories.forEach((category) => {
      const categoryPill = document.createElement("span");
      categoryPill.className = "location-category";
      categoryPill.textContent = category;
      panelCategories.appendChild(categoryPill);
    });

    
    panelGallery.replaceChildren();
    location.gallery.slice(0, 2).forEach((imagePath, index) => {
      const galleryImage = document.createElement("img");
      galleryImage.className = "location-gallery-image";
      galleryImage.src = imagePath || location.image;
      galleryImage.alt = `${location.title} gallery photo ${index + 1}`;
      galleryImage.loading = "lazy";
      galleryImage.onerror = () => {
        galleryImage.onerror = null;
        galleryImage.src = location.image;
      };
      panelGallery.appendChild(galleryImage);
    });

    activeLocation = location;
    lastActiveMarker = markerElement || lastActiveMarker;
    panelCloseButton.hidden = false;
    setPanelVisibility(true);
  }

  function hideLocationPanel() {
    if (!locationPanel.classList.contains("is-open")) return;
    setPanelVisibility(false);
  }

  function toggleLocationPanel() {
    if (locationPanel.classList.contains("is-open")) {
      hideLocationPanel();
      return;
    }

    
    if (activeLocation) {
      openLocationPanel(activeLocation, lastActiveMarker);
    }
  }

  panelCloseButton.addEventListener("click", toggleLocationPanel);


  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && locationPanel.classList.contains("is-open")) {
      hideLocationPanel();
      panelCloseButton.focus({ preventScroll: true });
    }
  });



  locations.forEach((location) => {
    const marker = new mapboxgl.Marker({ color: "#dbc46a" })
      .setLngLat(location.coordinates)
      .addTo(miniMap);

    const markerElement = marker.getElement();
    markerElement.classList.add("location-map-marker");
    markerElement.setAttribute("role", "button");
    markerElement.setAttribute("tabindex", "0");
    markerElement.setAttribute(
      "aria-label",
      `View details for ${location.title}`,
    );
    markerElement.title = `View ${location.title}`;

    markerElement.addEventListener("click", (event) => {
      event.stopPropagation();
      openLocationPanel(location, markerElement);
    });


    markerElement.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLocationPanel(location, markerElement);
      }
    });
  });
}
