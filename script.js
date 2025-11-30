/* ==========================================================
   ARTifacts — LOCALSTORAGE HELPERS
========================================================== */

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function load(key, fallback) {
  return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
}

/* ==========================================================
   ARTIST PROFILE (profile.html)
========================================================== */

function loadProfile() {
  const profile = load("artistProfile", {
    name: "",
    bio: "",
    profilePic: ""
  });

  document.getElementById("artistName").value = profile.name;
  document.getElementById("artistBio").value = profile.bio;

  document.getElementById("profilePic").src =
    profile.profilePic || "https://via.placeholder.com/200x200?text=Profile+Pic";
}

function saveProfile() {
  const profile = load("artistProfile", {});

  profile.name = document.getElementById("artistName").value;
  profile.bio = document.getElementById("artistBio").value;

  save("artistProfile", profile);
  alert("Profile saved!");
}

function saveProfilePic() {
  const file = document.getElementById("profilePicInput").files[0];
  if (!file) return alert("Please choose an image first!");

  const reader = new FileReader();
  reader.onload = () => {
    const profile = load("artistProfile", {});
    profile.profilePic = reader.result;
    save("artistProfile", profile);

    document.getElementById("profilePic").src = reader.result;
    alert("Profile picture updated!");
  };

  reader.readAsDataURL(file);
}

/* ==========================================================
   ARTWORK UPLOAD + DELETE (upload.html)
========================================================== */

function addArtwork() {
  const file = document.getElementById("artInput").files[0];
  if (!file) return alert("Select an artwork first!");

  const reader = new FileReader();
  reader.onload = () => {
    const artworks = load("artworks", []);
    artworks.push(reader.result);
    save("artworks", artworks);
    displayArtworks();
  };

  reader.readAsDataURL(file);
}

function deleteArtwork(index) {
  const artworks = load("artworks", []);
  artworks.splice(index, 1);
  save("artworks", artworks);
  displayArtworks();
}

function displayArtworks() {
  const container = document.getElementById("artList");
  if (!container) return; // Only run on upload page

  const artworks = load("artworks", []);
  container.innerHTML = "";

  artworks.forEach((img, i) => {
    container.innerHTML += `
      <div class="card">
        <img src="${img}">
        <button onclick="deleteArtwork(${i})">Delete</button>
      </div>
    `;
  });
}

/* ==========================================================
   ARTIST PORTFOLIO (artist.html)
========================================================== */

function loadPortfolio() {
  const profile = load("artistProfile", {
    name: "Unknown Artist",
    bio: "",
    profilePic: ""
  });

  // Profile info
  document.getElementById("artistDisplayName").textContent =
    profile.name || "Unnamed Artist";

  document.getElementById("artistDisplayBio").textContent =
    profile.bio || "No biography available.";

  document.getElementById("artistPic").src =
    profile.profilePic || "https://via.placeholder.com/200x200?text=Artist";

  // Artwork gallery
  const artworks = load("artworks", []);
  const gallery = document.getElementById("artGallery");
  gallery.innerHTML = "";

  artworks.forEach(img => {
    const el = document.createElement("img");
    el.src = img;
    gallery.appendChild(el);
  });
}

/* ==========================================================
   AR VIEWER (ar.html)
========================================================== */

let arIndex = 0;

function initAR() {
  const artworks = load("artworks", []);
  const assetContainer = document.getElementById("arAssets");
  const plane = document.getElementById("arPlane");

  if (!assetContainer || !plane) return; // Only run on AR page

  // Insert artworks into <a-assets>
  artworks.forEach((img, i) => {
    const asset = document.createElement("img");
    asset.id = "art-" + i;
    asset.src = img;
    assetContainer.appendChild(asset);
  });

  // Set first artwork if available
  if (artworks.length > 0) {
    plane.setAttribute("src", "#art-0");
  }

  // Buttons
  const prevBtn = document.getElementById("prevArt");
  const nextBtn = document.getElementById("nextArt");

  prevBtn.onclick = () => {
    if (artworks.length === 0) return;
    arIndex = (arIndex - 1 + artworks.length) % artworks.length;
    plane.setAttribute("src", "#art-" + arIndex);
  };

  nextBtn.onclick = () => {
    if (artworks.length === 0) return;
    arIndex = (arIndex + 1) % artworks.length;
    plane.setAttribute("src", "#art-" + arIndex);
  };
}
