"use strict";
const image = document.getElementById("apod-image");
const title = document.getElementById("apod-title");
const date = document.getElementById("apod-date");
const dateDetail = document.getElementById("apod-date-detail");
const dateInfo = document.getElementById("apod-date-info");
const mediaType = document.getElementById("apod-media-type");
const copyright = document.getElementById("apod-copyright");
const explanation = document.getElementById("apod-explanation");
const loading = document.getElementById("apod-loading");
const dateInput = document.getElementById("apod-date-input");
const loadBtn = document.getElementById("load-date-btn");
const todayBtn = document.getElementById("today-apod-btn");
const dateDisplay = document.getElementById("date-display");
const fullBtn = document.getElementById("full-btn");
let imageUrl = "";
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");
const featuredLaunch = document.getElementById("featured-launch");
const launchesGrid = document.getElementById("launches-grid");
const launchesCount = document.getElementById("launches-count");
const launchesCountMobile = document.getElementById("launches-count-mobile");

async function nasaData(selectedDate) {
  let url =
    "https://api.nasa.gov/planetary/apod?api_key=cpMKCqjtFTp7nNpqhnQbjbcm96qn7kJfLgDTj97C";

  if (selectedDate) {
    url += `&date=${selectedDate}`;
  }
  loading.classList.remove("hidden");
  image.classList.add("hidden");
  try {
    let response = await fetch(url);
    if (!response.ok) {
      throw new Error("Server error");
    }
    let data = await response.json();
    image.src = data.url;
    title.textContent = data.title;
    explanation.textContent = data.explanation;
    mediaType.textContent = data.media_type;
    date.textContent = "Astronomy Picture of the Day - " + data.date;
    dateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i> ${data.date}`;
    dateInfo.textContent = data.date;
    copyright.textContent = data.copyright || "NASA";
    dateInput.value = data.date;
    dateDisplay.textContent = data.date;
    imageUrl = data.hdurl || data.url;
    loading.classList.add("hidden");
    image.classList.remove("hidden");
  } catch (error) {
    console.log("Error fetching data:", error);
    loading.classList.add("hidden");
    title.textContent = "Failed to load space data";
    explanation.textContent =
      "NASA server is currently unavailable for this date. Please try another date.";
  }
}
nasaData();
loadBtn.addEventListener("click", function () {
  nasaData(dateInput.value);
});

todayBtn.addEventListener("click", function () {
  nasaData();
});

dateInput.addEventListener("change", function () {
  dateDisplay.textContent = dateInput.value;
});

fullBtn.addEventListener("click", function () {
  window.open(imageUrl, "_blank");
});
//============================================================================================
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    for (let j = 0; j < sections.length; j++) {
      sections[j].classList.add("hidden");
      navLinks[j].classList.remove("bg-blue-500/10", "text-blue-400");
    }

    let targetId = navLinks[i].getAttribute("data-section");
    document.getElementById(targetId).classList.remove("hidden");
    navLinks[i].classList.add("bg-blue-500/10", "text-blue-400");
  });
}
//=================================================================================================
async function getLaunches() {
  try {
    let response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );
    if (!response.ok) {
      throw new Error("Server error");
    }
    let data = await response.json();
    let launches = data.results;
    launchesCount.textContent = launches.length + " Launches";
    launchesCountMobile.textContent = launches.length;

    let first = launches[0];
    let firstDate = first.net.split("T")[0];
    let firstTime = first.net.split("T")[1].slice(0, 5);

    let missionDesc = "No mission description available.";
    if (first.mission) {
      missionDesc = first.mission.description;
    }

    let firstImg = `<div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"><i class="fas fa-rocket text-9xl text-slate-700/50"></i></div>`;
    if (first.image) {
      firstImg = `<img src="${first.image.image_url}" alt="${first.name}" class="w-full h-full object-cover" />`;
    }

    featuredLaunch.innerHTML = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                  <i class="fas fa-star"></i>
                  Featured Launch
                </span>
                <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                  ${first.status.abbrev}
                </span>
              </div>
              <h3 class="text-3xl font-bold mb-3 leading-tight">${first.name}</h3>
              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2">
                  <i class="fas fa-building"></i>
                  <span>${first.launch_service_provider.name}</span>
                </div>
                <div class="flex items-center gap-2">
                  <i class="fas fa-rocket"></i>
                  <span>${first.rocket.configuration.name}</span>
                </div>
              </div>
              <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                <i class="fas fa-rocket text-2xl text-blue-400"></i>
                <div>
                  <p class="text-xl font-bold text-blue-400">${first.status.abbrev}</p>
                  <p class="text-xs text-slate-400">Launch Status</p>
                </div>
              </div>
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-calendar"></i>
                    Launch Date
                  </p>
                  <p class="font-semibold">${firstDate}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-clock"></i>
                    Launch Time
                  </p>
                  <p class="font-semibold">${firstTime} UTC</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-map-marker-alt"></i>
                    Location
                  </p>
                  <p class="font-semibold text-sm">${first.pad.name}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-globe"></i>
                    Country
                  </p>
                  <p class="font-semibold">${first.pad.country.name}</p>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed mb-6">
                ${missionDesc}
              </p>
            </div>
          </div>
          <div class="relative">
            <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
              ${firstImg}
            </div>
          </div>
        </div>
      </div>
    `;

    let cards = "";
    for (let i = 1; i < launches.length; i++) {
      let item = launches[i];
      let itemDate = item.net.split("T")[0];
      let itemTime = item.net.split("T")[1].slice(0, 5);

      let itemImg = `<i class="fas fa-rocket text-5xl text-slate-700"></i>`;
      if (item.image) {
        itemImg = `<img src="${item.image.image_url}" alt="${item.name}" class="w-full h-full object-cover" />`;
      }

      cards += `
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
          <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
            ${itemImg}
            <div class="absolute top-3 right-3">
              <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                ${item.status.abbrev}
              </span>
            </div>
          </div>
          <div class="p-5">
            <div class="mb-3">
              <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                ${item.name}
              </h4>
              <p class="text-sm text-slate-400 flex items-center gap-2">
                <i class="fas fa-building text-xs"></i>
                ${item.launch_service_provider.name}
              </p>
            </div>
            <div class="space-y-2 mb-4">
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-calendar text-slate-500 w-4"></i>
                <span class="text-slate-300">${itemDate}</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-clock text-slate-500 w-4"></i>
                <span class="text-slate-300">${itemTime} UTC</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-rocket text-slate-500 w-4"></i>
                <span class="text-slate-300">${item.rocket.configuration.name}</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                <span class="text-slate-300 line-clamp-1">${item.pad.name}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
              <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                Details
              </button>
              <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                <i class="far fa-heart"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    launchesGrid.innerHTML = cards;
  } catch (error) {
    console.log("Error fetching launches:", error);
  }
}

getLaunches();

//==================================================================================================
let allPlanets = [];

async function getPlanets() {
  try {
    let response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    if (!response.ok) {
      throw new Error("Server error");
    }
    let data = await response.json();
    allPlanets = data.bodies;
  } catch (error) {
    console.log("Error fetching planets:", error);
  }
}

getPlanets();

const planetCards = document.querySelectorAll(".planet-card");

for (let i = 0; i < planetCards.length; i++) {
  planetCards[i].addEventListener("click", function () {
    let planetName = planetCards[i].getAttribute("data-planet-id");

    for (let j = 0; j < allPlanets.length; j++) {
      if (allPlanets[j].englishName.toLowerCase() === planetName) {
        let planet = allPlanets[j];

        document.getElementById("planet-detail-image").src =
          "./assets/images/" + planetName + ".png";
        document.getElementById("planet-detail-name").textContent =
          planet.englishName;
        document.getElementById("planet-detail-description").textContent =
          planet.description;
        document.getElementById("planet-distance").textContent =
          planet.semimajorAxis + " km";
        document.getElementById("planet-radius").textContent =
          planet.meanRadius + " km";
        document.getElementById("planet-density").textContent =
          planet.density + " g/cm³";
        document.getElementById("planet-orbital-period").textContent =
          planet.sideralOrbit + " days";
        document.getElementById("planet-rotation").textContent =
          planet.sideralRotation + " hours";
        document.getElementById("planet-gravity").textContent =
          planet.gravity + " m/s²";

        if (planet.moons) {
          document.getElementById("planet-moons").textContent =
            planet.moons.length;
        } else {
          document.getElementById("planet-moons").textContent = "0";
        }
        document.getElementById("planet-mass").textContent =
          planet.mass.massValue + " × 10^" + planet.mass.massExponent + " kg";

        if (planet.discoveredBy) {
          document.getElementById("planet-discoverer").textContent =
            planet.discoveredBy;
        } else {
          document.getElementById("planet-discoverer").textContent =
            "Known since antiquity";
        }

        if (planet.discoveryDate) {
          document.getElementById("planet-discovery-date").textContent =
            planet.discoveryDate;
        } else {
          document.getElementById("planet-discovery-date").textContent =
            "Ancient";
        }

        document.getElementById("planet-body-type").textContent =
          planet.bodyType;
        document.getElementById("planet-volume").textContent =
          planet.vol.volValue + " × 10^" + planet.vol.volExponent + " km³";

        document.getElementById("planet-perihelion").textContent =
          planet.perihelion + " km";
        document.getElementById("planet-aphelion").textContent =
          planet.aphelion + " km";
        document.getElementById("planet-eccentricity").textContent =
          planet.eccentricity;
        document.getElementById("planet-inclination").textContent =
          planet.inclination + "°";
        document.getElementById("planet-axial-tilt").textContent =
          planet.axialTilt + "°";
        document.getElementById("planet-temp").textContent =
          planet.avgTemp + " K";
        document.getElementById("planet-escape").textContent =
          planet.escape + " m/s";
      }
    }
  });
}
