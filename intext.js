const parkingPlaces = {
  "RS Puram": [
    { name: "Corporation Multilevel Car Parking" },
    { name: "Annapoorna Car Parking" },
    { name: "Sai Car and Two Wheeler Parking" }
  ],
  "Gandhipuram": [
    { name: "Corporation Parking Lot" },
    { name: "Pothys Car Parking" },
    { name: "The Chennai Silks Parking" }
  ],
  "Ukkadam": [
    { name: "Covai Parking" }
  ],
  "Ganapathy": [],
  "Saravanampatti": []
};

const areaSelect = document.getElementById("areaSelect");
const findButton = document.getElementById("findButton");
const resetButton = document.getElementById("resetButton");
const resultsContainer = document.getElementById("resultsContainer");
const resultCount = document.getElementById("resultCount");
const loadingState = document.getElementById("loadingState");
const emptyState = document.getElementById("emptyState");
const selectionError = document.getElementById("selectionError");

document.getElementById("currentYear").textContent = new Date().getFullYear();

function createParkingCard(parkingPlace, area) {
  const cardColumn = document.createElement("div");
  cardColumn.className = "col-md-6 col-lg-4";

  const card = document.createElement("article");
  card.className = "card parking-card";

  const cardBody = document.createElement("div");
  cardBody.className = "card-body p-4 d-flex flex-column";

  const headingRow = document.createElement("div");
  headingRow.className = "d-flex align-items-start gap-3 mb-3";

  const icon = document.createElement("span");
  icon.className = "parking-icon";
  icon.innerHTML = '<i class="bi bi-p-square fs-4" aria-hidden="true"></i>';

  const name = document.createElement("h3");
  name.className = "h5 fw-bold mb-0 mt-1";
  name.textContent = parkingPlace.name;

  headingRow.append(icon, name);

  const areaLine = document.createElement("p");
  areaLine.className = "small text-secondary mb-2";
  areaLine.innerHTML = '<i class="bi bi-geo-alt me-2" aria-hidden="true"></i>';
  areaLine.append(document.createTextNode(area));

  const addressLine = document.createElement("p");
  addressLine.className = "small text-secondary mb-4";
  addressLine.textContent = "Address details not verified";

  const mapsLink = document.createElement("a");
  mapsLink.className = "btn btn-outline-primary mt-auto";
  mapsLink.href = "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(parkingPlace.name + ", Coimbatore");
  mapsLink.target = "_blank";
  mapsLink.rel = "noopener noreferrer";
  mapsLink.innerHTML = '<i class="bi bi-map me-2" aria-hidden="true"></i>View on Google Maps';

  cardBody.append(headingRow, areaLine, addressLine, mapsLink);
  card.append(cardBody);
  cardColumn.append(card);

  return cardColumn;
}

function showResults() {
  const area = areaSelect.value;
  if (!area) {
    selectionError.hidden = false;
    areaSelect.classList.add("is-invalid");
    areaSelect.focus();
    return;
  }

  selectionError.hidden = true;
  areaSelect.classList.remove("is-invalid");
  findButton.disabled = true;
  resetButton.disabled = true;
  resultsContainer.replaceChildren();
  resultCount.textContent = "";
  emptyState.hidden = true;
  loadingState.hidden = false;

  window.setTimeout(function () {
    const matches = parkingPlaces[area] || [];
    loadingState.hidden = true;
    resultCount.textContent = matches.length === 1
      ? "1 parking location found"
      : matches.length + " parking locations found";

    if (matches.length > 0) {
      matches.forEach(function (parkingPlace) {
        resultsContainer.append(createParkingCard(parkingPlace, area));
      });
    } else {
      const message = area === "Ganapathy" || area === "Saravanampatti"
        ? "No verified parking locations are listed for " + area + " yet."
        : "No parking locations found for this area.";
      emptyState.innerHTML =
        '<i class="bi bi-info-circle text-primary fs-1" aria-hidden="true"></i>' +
        '<h3 class="h5 mt-3">No verified parking places</h3>' +
        '<p class="text-secondary mb-0"></p>';
      emptyState.querySelector("p").textContent = message;
      emptyState.hidden = false;
    }

    findButton.disabled = false;
    resetButton.disabled = false;
  }, 450);
}

function resetSearch() {
  areaSelect.selectedIndex = 0;
  areaSelect.classList.remove("is-invalid");
  selectionError.hidden = true;
  resultsContainer.replaceChildren();
  resultCount.textContent = "";
  loadingState.hidden = true;
  emptyState.innerHTML =
    '<i class="bi bi-geo-alt text-primary fs-1" aria-hidden="true"></i>' +
    '<h3 class="h5 mt-3">Choose an area to get started</h3>' +
    '<p class="text-secondary mb-0">Parking places will appear here after you search.</p>';
  emptyState.hidden = false;
}

findButton.addEventListener("click", showResults);
resetButton.addEventListener("click", resetSearch);

areaSelect.addEventListener("change", function () {
  selectionError.hidden = true;
  areaSelect.classList.remove("is-invalid");
});

document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    const navigation = document.getElementById("mainNavigation");
    if (navigation.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navigation).hide();
    }
  });
});
