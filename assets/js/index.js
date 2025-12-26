var navLinks = document.querySelectorAll(".nav-link");
var sections = document.querySelectorAll(".app-section");
navLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    sections.forEach(section => {
      section.classList.add("hidden");
    });
    var sectionId = this.dataset.section;
    document.getElementById(sectionId).classList.remove("hidden");
    navLinks.forEach(l => {
      l.classList.remove("bg-blue-500/10", "text-blue-400");
      l.classList.add("text-slate-300");
    });
    this.classList.add("bg-blue-500/10", "text-blue-400");
    this.classList.remove("text-slate-300");
  });
});
// NASA APOD
// elements
var API_KEY = "6U3lPsnN7t9lzPj0Six804W1Xt2qBd3EOxwAOeNZ";
var img = document.getElementById("apod-image");
var title = document.getElementById("apod-title");
var explanation = document.getElementById("apod-explanation");
var dateText = document.getElementById("apod-date");
var dateDetail = document.getElementById("apod-date-detail");
var dateInfo = document.getElementById("apod-date-info");
var mediaType = document.getElementById("apod-media-type");
var copyright = document.getElementById("apod-copyright");
var loading = document.getElementById("apod-loading");
var loadBtn = document.getElementById("load-date-btn");
var todayBtn = document.getElementById("today-apod-btn");
var dateInput = document.getElementById("apod-date-input");
var dataInput = document.getElementById("data-input-date");
async function loadAPOD(date = "") {
  loading.classList.remove("hidden");
  var url = `https://api.nasa.gov/planetary/apod?api_key=6U3lPsnN7t9lzPj0Six804W1Xt2qBd3EOxwAOeNZ`;
  if (date) url += `&date=${date}`;
  var response = await fetch(url);
  if (!response.ok) {
    console.error("Error:", response.status);
    loading.classList.add("hidden");
    return;
  }
  var data = await response.json();
  mediaType.textContent = data.media_type;

  if (data.media_type === "image") {
  img.onload = () => {
    loading.classList.add("hidden"); 
  };
  img.src = data.url;
  img.alt = data.title;
} else {
  img.src = "./assets/images/placeholder.webp";
}
  title.textContent = data.title;
  explanation.textContent = data.explanation;
  dateText.textContent = `Astronomy Picture of the Day - ${data.date}`;
  dataInput.innerHTML = `<span class="text-sm">${data.date}</span>`
  dateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
  dateInfo.textContent = data.date;
  copyright.textContent = data.copyright? `© ${data.copyright}`: "© NASA";
  loading.classList.add("hidden");
}
loadAPOD();

loadBtn.addEventListener("click", () => {
  if (dateInput.value) {
    loadAPOD(dateInput.value);
  }
});
todayBtn.addEventListener("click", () => {
  loadAPOD();
});
// SpaceDevs Launches API
var featuredLaunch = document.getElementById("featured-launch");
var grid = document.getElementById("launches-grid");
async function loadLaunches() {
  const res = await fetch("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
  const data = await res.json();
  const launches = data.results;
  // console.log(launches);
 // FEATURED LAUNCH
  const featured = launches[0];
  const launchDate = new Date(featured.net);
  const formattedDate = launchDate.toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});
  const formattedTime = launchDate.toLocaleTimeString("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});
  featuredLaunch.innerHTML = `
    <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        Go
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${featured.name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${featured.launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${featured.rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">2</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">  ${formattedDate}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${formattedTime} UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${featured.pad.name}, ${featured.pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${featured.pad.location.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      Details TBD.
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->    
                   <img src="${featured.image.image_url}" alt="${featured.name}" class="w-full h-full object-cover" />
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                </div>
              </div>
            </div>
  `;
//launches-grid
  launches.slice(1).forEach(launch => {
  const launchDate = new Date(launch.net);
  const formattedDate = launchDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const formattedTime = launchDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });

  const imgHtml = launch.image?.image_url
    ? `<img src="${launch.image.image_url}" alt="${launch.name}" class="w-full h-full object-cover">`
    : `<i class="fas fa-space-shuttle text-5xl text-slate-700"></i>`;

  grid.innerHTML += `
    <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
      <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
        ${imgHtml}
      </div>
      <div class="p-5">
        <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${launch.name}</h4>
        <p class="text-sm text-slate-400 flex items-center gap-2">
          <i class="fas fa-building text-xs"></i>
          ${launch.launch_service_provider.name}
        </p>
        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-calendar text-slate-500 w-4"></i>
            <span class="text-slate-300">${formattedDate}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-clock text-slate-500 w-4"></i>
            <span class="text-slate-300">${formattedTime} UTC</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-rocket text-slate-500 w-4"></i>
            <span class="text-slate-300">${launch.rocket.configuration.name}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
            <span class="text-slate-300 line-clamp-1">${launch.pad.name}, ${launch.pad.location.name}</span>
          </div>
        </div>
      </div>
    </div>
  `;
});
}
loadLaunches();
// Solar System
let planets = [];
async function fetchPlanets() {
  const resPlanet = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets"
  );
  const data = await resPlanet.json();
  planets = data.bodies.filter((body) => body.isPlanet);
  const earth = planets.find((p) => p.englishName === "Earth");
  updatePlanetCards(earth);  
}
fetchPlanets();
function updatePlanetCards(planet) {
  // console.log(planet);
    document.getElementById("planet-detail-name").textContent =
    planet.englishName;
  document.getElementById("planet-detail-image").src =
    `./assets/images/${planet.englishName.toLowerCase()}.png`;
  document.getElementById("planet-detail-description").textContent =
    planet.description;
  // Stats
  document.getElementById("planet-distance").textContent =
    planet.semimajorAxis
      ? `${planet.semimajorAxis.toLocaleString()} km`
      : "N/A";

  document.getElementById("planet-radius").textContent =
    planet.meanRadius
      ? `${planet.meanRadius.toLocaleString()} km`
      : "N/A";

  document.getElementById("planet-mass").textContent =
    planet.mass?.massValue
      ? `${planet.mass.massValue} × 10${planet.mass.massExponent} kg`
      : "N/A";

  document.getElementById("planet-density").textContent =
    planet.density
      ? `${planet.density} g/cm³`
      : "N/A";

  document.getElementById("planet-gravity").textContent =
    planet.gravity
      ? `${planet.gravity} m/s²`
      : "N/A";

  document.getElementById("planet-moons").textContent =
    planet.moons?.length || 0;

  document.getElementById("planet-orbital-period").textContent =
    planet.sideralOrbit
      ? `${planet.sideralOrbit} days`
      : "N/A";

  document.getElementById("planet-rotation").textContent =
    planet.sideralRotation
      ? `${planet.sideralRotation} hours`
      : "N/A";

  // Discovery
  document.getElementById("planet-discoverer").textContent =
    planet.discoveredBy || "Known since antiquity";

    document.getElementById("planet-discovery-date").textContent =
      planet.discoveryDate || "Ancient times";

    document.getElementById("planet-volume").textContent =
  `${planet.vol.volValue} × 10^${planet.vol.volExponent} km³`;
    
  document.getElementById("planet-body-type").textContent = "Planet";

  // Orbital
  document.getElementById("planet-perihelion").textContent =
    planet.perihelion
      ? `${planet.perihelion.toLocaleString()} km`
      : "N/A";

  document.getElementById("planet-aphelion").textContent =
    planet.aphelion
      ? `${planet.aphelion.toLocaleString()} km`
      : "N/A";

  document.getElementById("planet-temp").textContent =
    planet.avgTemp ? `${planet.avgTemp} K` : "N/A";
}
document.querySelectorAll(".planet-card").forEach((card) => {
  card.addEventListener("click", () => {
    const planetId = card.dataset.planetId;

    const planet = planets.find(
      (p) => p.englishName.toLowerCase() === planetId
    );

    if (planet) {
      updatePlanetCards(planet);
    }
  });
});










