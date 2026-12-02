//creat product
//save in localstorage
//clear inputs
//read
//count
//delete
//update
//search
//clean   data

//variables
let contactPhoto = document.getElementById("contactPhoto");
let fullName = document.getElementById("fullName");
let phoneNumber = document.getElementById("phoneNumber");
let emailAddress = document.getElementById("emailAddress");
let address = document.getElementById("address");
let group = document.getElementById("group");
let notes = document.getElementById("notes");
let isFavorite = document.getElementById("isFavorite");
let isEmergency = document.getElementById("isEmergency");
let cancelBtn = document.getElementById("cancelBtn");
let saveContactBtn = document.getElementById("saveContactBtn");
let totalCount = document.getElementById("totalCount");
let favoritesCount = document.getElementById("favoritesCount");
let contactModalTitle = document.getElementById("contactModalTitle");
let contactForm = document.getElementById("contactForm");
let Contacts;
let temp;
//let mood = "create";
function setMode(newMode) {
  mood = newMode;
  if (mood === "create") {
    document.getElementById("contactModalTitle").innerHTML = `Add New Content`;
  } else {
    document.getElementById("contactModalTitle").innerHTML = `Update Content`;
  }
}

if (localStorage.Contacts != null) {
  Contacts = JSON.parse(localStorage.Contacts);
} else {
  Contacts = [];
}
let Tittle;
saveContactBtn.onclick = function (e) {
  e.preventDefault();
  if (!contactForm.checkValidity()) return;
  let NewContact = {
    contactPhoto: contactPhoto.value,
    fullName: fullName.value,
    phoneNumber: phoneNumber.value,
    emailAddress: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    isFavorite: isFavorite.checked,
    isEmergency: isEmergency.checked,
  };
  if (mood === "create") {
    Contacts.push(NewContact);
  } else {
    Contacts[temp] = NewContact;
    setMode("create");
  }

  localStorage.setItem("Contacts", JSON.stringify(Contacts));
  clearData();
  displayContacts();

  Swal.fire({
    title: "Drag me!",
    icon: "success",
    draggable: true,
  });
};
function clearData() {
  contactPhoto.value = "";
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;
}
function displayContacts() {
  let card = " ";
  let emptycontant = "";
  if (Contacts.length > 0) {
    for (let i = 0; i < Contacts.length; i++) {
      let star = Contacts[i].isFavorite
        ? `<span class="avatar-badge avatar-badge-favorite position-absolute d-flex align-items-center justify-content-center rounded-circle text-white"
                  ><i class="fa-solid fa-star"></i></span>`
        : "";
      let Hart = Contacts[i].isEmergency
        ? `<span class="avatar-badge avatar-badge-emergency position-absolute d-flex align-items-center justify-content-center rounded-circle text-white"
                  ><i class="fa-solid fa-heart-pulse"></i></span>`
        : "";
      card += `<div class="col-12 col-xl-6">
        <article class="contact-card card border-0 shadow-sm rounded-4 overflow-hidden h-100">
          <div class="card-body d-flex flex-column gap-3">
            <div class="d-flex align-items-center gap-3">
              <div
                class="contact-avatar position-relative bg-gradient-amber d-flex align-items-center justify-content-center flex-shrink-0 rounded-4 text-white fs-4 fw-bold">
                <span class="contact-initials">${getInitials(Contacts[i].fullName)}</span>   
                  ${star}  
                  ${Hart}   
              </div>
              <div class="min-w-0">
                <h3 class="contact-name h6 fw-bold mb-2">${Contacts[i].fullName}</h3>
                <p class="d-flex align-items-center gap-2 text-secondary mb-0">
                  <span class="chip-phone icon-sm d-flex align-items-center justify-content-center rounded-2"
                    ><i class="fa-solid fa-phone small"></i
                  ></span>
                  <span class="contact-phone">${Contacts[i].phoneNumber}</span>
                </p>
              </div>
            </div>
            <p class="d-flex align-items-center gap-2 text-secondary mb-0">
              <span class="chip-email icon-sm d-flex align-items-center justify-content-center rounded-2"
                ><i class="fa-solid fa-envelope small"></i
              ></span>
              <span class="contact-email">${Contacts[i].emailAddress}</span>
            </p>
            <p class="d-flex align-items-center gap-2 text-secondary mb-0">
              <span class="chip-address icon-sm d-flex align-items-center justify-content-center rounded-2"
                ><i class="fa-solid fa-location-dot small"></i
              ></span>
              <span class="contact-address">${Contacts[i].address}</span>
            </p>
            <div class="d-flex flex-wrap gap-2">
              <span class="tag-group badge fw-medium rounded-2">${Contacts[i].group}</span>
              ${
                Contacts[i].isEmergency
                  ? `              <span class="tag-emergency badge fw-medium rounded-2"
                ><i class="fa-solid fa-heart-pulse"></i> Emergency</span
              >`
                  : ""
              }
            </div>
          </div>
          <div class="card-footer bg-light border-top d-flex align-items-center justify-content-between px-3 py-3">
            <div class="d-flex gap-2">
              <a
                class="action-call icon-md d-flex align-items-center justify-content-center rounded-3 text-decoration-none"
                href="tel:${Contacts[i].phoneNumber}"
                aria-label="Call"
                ><i class="fa-solid fa-phone"></i
              ></a>
              <a
                class="action-mail icon-md d-flex align-items-center justify-content-center rounded-3 text-decoration-none"
                href="mailto:${Contacts[i].emailAddress}"
                aria-label="Email"
                ><i class="fa-solid fa-envelope"></i
              ></a>
            </div>
            <div class="d-flex gap-2">
              <button
                class="action-favorite btn icon-md p-0 d-flex align-items-center justify-content-center rounded-3 ${Contacts[i].isFavorite ? "is-active" : ""}"
                type="button"
                onclick="toggleFavorite(${i})"
                aria-label="Toggle favorite">
                <i class="fa-solid fa-star"></i>
              </button>
              <button
                class="action-emergency btn icon-md  p-0 d-flex align-items-center justify-content-center rounded-3 ${Contacts[i].isEmergency ? "is-active" : ""}"
                type="button"
                onclick="toggleEmergency(${i})"
                aria-label="Toggle emergency">
                <i class="fa-solid fa-heart-pulse"></i>
              </button>
              <button
                class="action-edit btn btn-light icon-md p-0 d-flex align-items-center justify-content-center rounded-3 text-secondary"
                onclick="Update(${i})"
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#contactModal">
                <i class="fa-solid fa-pencil"></i>
              </button>
              <button
                class="action-delete btn btn-light icon-md p-0 d-flex align-items-center justify-content-center rounded-3 text-secondary"
                type="button"
                onclick="Deletitem(${i})"
                aria-label="Delete">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </article>
      </div>`;

      document.getElementById("contactsList").innerHTML = card;
    }
  } else {
    document.getElementById("contactsList").innerHTML = "";
    emptycontant += `
        <div class="icon-xl bg-light d-inline-flex align-items-center justify-content-center rounded-4 fs-1 mb-4 empty-icon">
        <i class="fa-solid fa-address-book"></i>
        </div>
        <p class="fs-5 fw-medium mb-1">No contacts found</p>
        <p class="text-body-tertiary mb-0">Click "Add Contact" to get started</p>
      `;
    document.getElementById("contactsEmptyState").innerHTML = emptycontant;
  }
}
total();
displayContacts();

//display Sidebar
function renderSidebarLists() {
  let favHTML = "";
  let emgHTML = "";

  for (let i = 0; i < Contacts.length; i++) {
    let item = ` <div class="side-item d-flex align-items-center gap-3 p-2 rounded-3 bg-light">
        <div
          class="side-item-avatar bg-gradient-amber icon-md d-flex align-items-center justify-content-center rounded-3 text-white fw-bold small">
        <span class="contact-initials">${getInitials(Contacts[i].fullName)}</span>   
        </div>
        <div class="flex-grow-1">
          <p class="side-item-name fw-semibold mb-0">${Contacts[i].fullName}</p>
          <p class="side-item-phone small text-secondary mb-0">${Contacts[i].phoneNumber}</p>
        </div>
        <a
          class="action-call icon-sm d-flex align-items-center justify-content-center rounded-2 text-decoration-none"
          href="tel:"
          aria-label="Call"
          ><i class="fa-solid fa-phone"></i
        ></a>
      </div>`;

    if (Contacts[i].isFavorite) {
      favHTML += item;
    }
    if (Contacts[i].isEmergency) {
      emgHTML += item;
    }
  }

  document.getElementById("favoritesList").innerHTML =
    favHTML || `<p class="text-body-tertiary small mb-0">No favorites yet</p>`;
  document.getElementById("emergencyList").innerHTML =
    emgHTML || `<p class="text-body-tertiary small mb-0">No emergency contacts yet</p>`;
}
renderSidebarLists();
function Deletitem(i) {
  Contacts.splice(i, 1);
  localStorage.setItem("Contacts", JSON.stringify(Contacts));
  displayContacts();
}

function Update(i) {
  contactPhoto.value = Contacts[i].contactPhoto;
  fullName.value = Contacts[i].fullName;
  phoneNumber.value = Contacts[i].phoneNumber;
  emailAddress.value = Contacts[i].emailAddress;
  address.value = Contacts[i].address;
  group.value = Contacts[i].group;
  notes.value = Contacts[i].notes;
  isFavorite.checked = Contacts[i].isFavorite;
  isEmergency.checked = Contacts[i].isEmergency;
  temp = i;
  setMode("Update");
}
function total() {
  let favoritesCounter = 0;
  let emergency = 0;

  for (let i = 0; i < Contacts.length; i++) {
    if (Contacts[i].isFavorite) {
      favoritesCounter++;
    }
    if (Contacts[i].isEmergency) {
      emergency++;
    }
  }

  document.getElementById("totalCount").innerHTML = Contacts.length;
  document.getElementById("favoritesCount").innerHTML = favoritesCounter;
  document.getElementById("emergencyCount").innerHTML = emergency;

  renderSidebarLists(); // ← الجديد
}

function searchContacts(value) {
  let card = "";
  let found = 0;
  let contactsList = document.getElementById("contactsList");
  let emptyState = document.getElementById("contactsEmptyState");

  for (let i = 0; i < Contacts.length; i++) {
    if (Contacts[i].fullName.toLowerCase().includes(value.toLowerCase())) {
      found++;

      let star = Contacts[i].isFavorite
        ? `<span class="avatar-badge avatar-badge-favorite position-absolute d-flex align-items-center justify-content-center rounded-circle text-white"
                  ><i class="fa-solid fa-star"></i></span>`
        : "";
      let Hart = Contacts[i].isEmergency
        ? `<span class="avatar-badge avatar-badge-emergency position-absolute d-flex align-items-center justify-content-center rounded-circle text-white"
                  ><i class="fa-solid fa-heart-pulse"></i></span>`
        : "";
      card += `<div class="col-12 col-xl-6">
        <article class="contact-card card border-0 shadow-sm rounded-4 overflow-hidden h-100">
          <div class="card-body d-flex flex-column gap-3">
            <div class="d-flex align-items-center gap-3">
              <div
                class="contact-avatar position-relative bg-gradient-amber d-flex align-items-center justify-content-center flex-shrink-0 rounded-4 text-white fs-4 fw-bold">
                <span class="contact-initials">ME</span>   
                  ${star}  
                  ${Hart}   
              </div>
              <div class="min-w-0">
                <h3 class="contact-name h6 fw-bold mb-2">${Contacts[i].fullName}</h3>
                <p class="d-flex align-items-center gap-2 text-secondary mb-0">
                  <span class="chip-phone icon-sm d-flex align-items-center justify-content-center rounded-2"
                    ><i class="fa-solid fa-phone small"></i
                  ></span>
                  <span class="contact-phone">${Contacts[i].phoneNumber}</span>
                </p>
              </div>
            </div>
            <p class="d-flex align-items-center gap-2 text-secondary mb-0">
              <span class="chip-email icon-sm d-flex align-items-center justify-content-center rounded-2"
                ><i class="fa-solid fa-envelope small"></i
              ></span>
              <span class="contact-email">${Contacts[i].emailAddress}</span>
            </p>
            <p class="d-flex align-items-center gap-2 text-secondary mb-0">
              <span class="chip-address icon-sm d-flex align-items-center justify-content-center rounded-2"
                ><i class="fa-solid fa-location-dot small"></i
              ></span>
              <span class="contact-address">${Contacts[i].address}</span>
            </p>
            <div class="d-flex flex-wrap gap-2">
              <span class="tag-group badge fw-medium rounded-2">${Contacts[i].group}</span>
              <span class="tag-emergency badge fw-medium rounded-2"
                ><i class="fa-solid fa-heart-pulse"></i> Emergency</span
              >
            </div>
          </div>
          <div class="card-footer bg-light border-top d-flex align-items-center justify-content-between px-3 py-3">
            <div class="d-flex gap-2">
              <a
                class="action-call icon-md d-flex align-items-center justify-content-center rounded-3 text-decoration-none"
                href="tel:${Contacts[i].phoneNumber}"
                aria-label="Call"
                ><i class="fa-solid fa-phone"></i
              ></a>
              <a
                class="action-mail icon-md d-flex align-items-center justify-content-center rounded-3 text-decoration-none"
                href="mailto:${Contacts[i].emailAddress}"
                aria-label="Email"
                ><i class="fa-solid fa-envelope"></i
              ></a>
            </div>
            <div class="d-flex gap-2">
              <button
                class="action-favorite btn icon-md p-0 d-flex align-items-center justify-content-center rounded-3"
                type="button"
                aria-label="Toggle favorite">
                <i class="fa-solid fa-star"></i>
              </button>
              <button
                class="action-emergency btn icon-md p-0 d-flex align-items-center justify-content-center rounded-3"
                type="button"
                aria-label="Toggle emergency">
                <i class="fa-solid fa-heart-pulse"></i>
              </button>
              <button
                class="action-edit btn btn-light icon-md p-0 d-flex align-items-center justify-content-center rounded-3 text-secondary"
                onclick="Update(${i})"
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#contactModal">
                <i class="fa-solid fa-pencil"></i>
              </button>
              <button
                class="action-delete btn btn-light icon-md p-0 d-flex align-items-center justify-content-center rounded-3 text-secondary"
                type="button"
                onclick="Deletitem(${i})"
                aria-label="Delete">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </article>
      </div>`;
    }
  }

  // بعد الـ for، مرة واحدة
  contactsList.innerHTML = card;

  if (found > 0) {
    emptyState.innerHTML = "";
  } else {
    emptyState.innerHTML = `
        <div class="icon-xl bg-light d-inline-flex align-items-center justify-content-center rounded-4 fs-1 mb-4 empty-icon">
        <i class="fa-solid fa-address-book"></i>
        </div>
        <p class="fs-5 fw-medium mb-1">No contacts found</p>
        <p class="text-body-tertiary mb-0">Try a different name</p>
      `;
  }
}
function toggleFavorite(i) {
  Contacts[i].isFavorite = !Contacts[i].isFavorite;
  localStorage.setItem("Contacts", JSON.stringify(Contacts));
  total();
  displayContacts();
}

function toggleEmergency(i) {
  Contacts[i].isEmergency = !Contacts[i].isEmergency;
  localStorage.setItem("Contacts", JSON.stringify(Contacts));
  total();
  displayContacts();
}
setMode("create");
document.getElementById("contactModal").addEventListener("hidden.bs.modal", function () {
  clearData();
  setMode("create");
});
function getInitials(name) {
  let words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w !== "");
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}
