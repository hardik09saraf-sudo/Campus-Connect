// Organizer Security PIN & Category Images

// Reads saved PIN from localStorage, or defaults to "1234"
function getOrganizerPin() {
  return localStorage.getItem("campusAdminPin") || "1234";
}

var categoryImages = {
  Technology: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  Cultural: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
  Sports: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80",
  Workshop: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
  Competition: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  Seminar: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
};


// Default Data & Local Storage Setup

var defaultEvents = [
  {
    id: "e1",
    name: "AI & Robotics Expo",
    date: "2026-10-18",
    time: "10:00",
    category: "Technology",
    capacity: 120,
    venue: "Innovation Hall",
    image: categoryImages.Technology,
    description: "Explore student-built robots, AI prototypes and emerging technology projects.",
    registrations: 38
  },
  {
    id: "e2",
    name: "Campus Cultural Night",
    date: "2026-10-24",
    time: "18:30",
    category: "Cultural",
    capacity: 300,
    venue: "Open Air Theatre",
    image: categoryImages.Cultural,
    description: "An evening of music, dance, theatre and performances by campus talent.",
    registrations: 146
  },
  {
    id: "e3",
    name: "Inter-College Cricket Cup",
    date: "2026-10-27",
    time: "08:00",
    category: "Sports",
    capacity: 180,
    venue: "University Sports Ground",
    image: categoryImages.Sports,
    description: "Compete with teams from across the region in the annual cricket tournament.",
    registrations: 102
  },
  {
    id: "e4",
    name: "Web Development Bootcamp",
    date: "2026-11-02",
    time: "11:00",
    category: "Workshop",
    capacity: 80,
    venue: "Computer Lab 3",
    image: categoryImages.Workshop,
    description: "Build a responsive web application from scratch using HTML, CSS and JavaScript.",
    registrations: 51
  },
  {
    id: "e5",
    name: "Hackathon 2026",
    date: "2026-11-08",
    time: "09:00",
    category: "Competition",
    capacity: 150,
    venue: "Startup Centre",
    image: categoryImages.Competition,
    description: "A 24-hour innovation challenge where teams build solutions for real-world problems.",
    registrations: 138
  },
  {
    id: "e6",
    name: "Future of Engineering Seminar",
    date: "2026-11-14",
    time: "14:00",
    category: "Seminar",
    capacity: 220,
    venue: "Main Auditorium",
    image: categoryImages.Seminar,
    description: "Industry experts discuss careers, research and the technologies shaping engineering.",
    registrations: 77
  }
];

var savedEvents = localStorage.getItem("campusEvents");
var events = savedEvents ? JSON.parse(savedEvents) : defaultEvents;

var savedRegistrations = localStorage.getItem("campusRegistrations");
var registrations = savedRegistrations ? JSON.parse(savedRegistrations) : [];

var savedBookmarks = localStorage.getItem("campusBookmarks");
var bookmarks = savedBookmarks ? JSON.parse(savedBookmarks) : [];

function saveData() {
  localStorage.setItem("campusEvents", JSON.stringify(events));
  localStorage.setItem("campusRegistrations", JSON.stringify(registrations));
  localStorage.setItem("campusBookmarks", JSON.stringify(bookmarks));
}


// Helper Utility Functions

function toast(message) {
  var toastBox = document.getElementById("toast");
  toastBox.textContent = message;
  toastBox.classList.add("show");

  setTimeout(function() {
    toastBox.classList.remove("show");
  }, 2500);
}

function getDayAndMonth(dateString) {
  var months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  var parts = dateString.split("-");
  var day = parts[2];
  var monthIndex = parseInt(parts[1], 10) - 1;

  return {
    day: day,
    month: months[monthIndex]
  };
}

function getEventImage(item) {
  if (item.image && item.image.trim() !== "") {
    return item.image;
  }
  return categoryImages[item.category] || categoryImages.Technology;
}

function isUserRegistered(eventId) {
  for (var i = 0; i < registrations.length; i++) {
    if (registrations[i].eventId === eventId) {
      return true;
    }
  }
  return false;
}

function isEventBookmarked(eventId) {
  return bookmarks.indexOf(eventId) !== -1;
}

function findEventById(eventId) {
  for (var i = 0; i < events.length; i++) {
    if (events[i].id === eventId) {
      return events[i];
    }
  }
  return null;
}


// Organizer Role-Based Access Lock & PIN Management

function isAdminUnlocked() {
  return sessionStorage.getItem("campusAdminUnlocked") === "true";
}

function openAdminLogin() {
  document.getElementById("adminPinInput").value = "";
  document.getElementById("adminLoginModal").classList.add("open");
}

function closeAdminLogin() {
  document.getElementById("adminLoginModal").classList.remove("open");
}

function verifyAdminLogin(e) {
  e.preventDefault();
  var enteredPin = document.getElementById("adminPinInput").value.trim();

  if (enteredPin === getOrganizerPin()) {
    sessionStorage.setItem("campusAdminUnlocked", "true");
    closeAdminLogin();
    toast("Organizer console unlocked 🔓");
    showPage("admin");
  } else {
    toast("Incorrect PIN! Access denied.");
  }
}

function logoutAdmin() {
  sessionStorage.removeItem("campusAdminUnlocked");
  toast("Organizer console locked 🔒");
  showPage("home");
}

function changeAdminPin() {
  document.getElementById("currentPinInput").value = "";
  document.getElementById("newPinInput").value = "";
  document.getElementById("changePinModal").classList.add("open");
}

function closeChangePinModal() {
  document.getElementById("changePinModal").classList.remove("open");
}

function saveNewPin(e) {
  e.preventDefault();
  var currentPin = document.getElementById("currentPinInput").value.trim();
  var newPin = document.getElementById("newPinInput").value.trim();

  if (currentPin !== getOrganizerPin()) {
    toast("Current PIN is incorrect!");
    return;
  }

  if (newPin === "") {
    toast("New PIN cannot be empty.");
    return;
  }

  localStorage.setItem("campusAdminPin", newPin);
  closeChangePinModal();
  toast("PIN updated! Locking console to verify... 🔑");

  // Locks console automatically so you can test the new PIN immediately
  setTimeout(function() {
    logoutAdmin();
  }, 1000);
}


// Navigation

function showPage(pageName) {
  // Block students from accessing Organizer page without PIN
  if (pageName === "admin" && !isAdminUnlocked()) {
    openAdminLogin();
    return;
  }

  var allPages = document.querySelectorAll(".page");
  for (var i = 0; i < allPages.length; i++) {
    allPages[i].classList.remove("active-page");
  }

  var targetPage = document.getElementById("page-" + pageName);
  if (targetPage) {
    targetPage.classList.add("active-page");
  }

  var navLinks = document.querySelectorAll(".nav-link");
  for (var j = 0; j < navLinks.length; j++) {
    if (navLinks[j].getAttribute("data-page") === pageName) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }

  if (pageName === "home") {
    renderFeaturedEvents();
  } else if (pageName === "events") {
    renderEvents();
  } else if (pageName === "my-events") {
    renderRegistrations();
  } else if (pageName === "admin") {
    renderAdmin();
  }

  window.scrollTo(0, 0);
}

function toggleMobileNav() {
  var nav = document.querySelector(".topbar nav");
  nav.classList.toggle("mobile-open");
}


// Bookmarking Events

function toggleBookmark(eventId) {
  var idx = bookmarks.indexOf(eventId);
  if (idx === -1) {
    bookmarks.push(eventId);
    toast("Event saved to bookmarks ♥");
  } else {
    bookmarks.splice(idx, 1);
    toast("Removed from bookmarks");
  }

  saveData();
  renderFeaturedEvents();
  renderEvents();
}


// Displaying Events

function createEventCardHTML(item) {
  var dateInfo = getDayAndMonth(item.date);
  var remainingSeats = item.capacity - item.registrations;
  if (remainingSeats < 0) remainingSeats = 0;

  var fillPercent = Math.min(100, Math.round((item.registrations / item.capacity) * 100));
  var isAlmostFull = remainingSeats > 0 && remainingSeats <= Math.ceil(item.capacity * 0.2);

  var registered = isUserRegistered(item.id);
  var bookmarked = isEventBookmarked(item.id);
  var bgImage = getEventImage(item);

  var buttonText = "Register";
  var isButtonDisabled = false;

  if (registered) {
    buttonText = "Registered ✓";
    isButtonDisabled = true;
  } else if (remainingSeats === 0) {
    buttonText = "Full";
    isButtonDisabled = true;
  }

  var disabledAttr = isButtonDisabled ? "disabled" : "";
  var seatText = remainingSeats === 0 ? "FULL" : remainingSeats + " seats left";

  var html = "";
  html += '<article class="event-card">';
  html += '  <div class="event-top" style="background-image: url(\'' + bgImage + '\')">';
  html += '    <div class="event-top-row">';
  html += '      <span class="category">' + item.category + '</span>';
  html += '      <button class="bookmark-btn ' + (bookmarked ? 'saved' : '') + '" onclick="toggleBookmark(\'' + item.id + '\')" title="Save event">' + (bookmarked ? '♥' : '♡') + '</button>';
  html += '    </div>';
  html += '    <div class="event-date"><b>' + dateInfo.day + '</b><small>' + dateInfo.month + '</small></div>';
  if (isAlmostFull) {
    html += '    <span class="urgent-badge">ALMOST FULL</span>';
  }
  html += '  </div>';
  html += '  <div class="event-body">';
  html += '    <h3>' + item.name + '</h3>';
  html += '    <div class="event-meta">📍 ' + item.venue + ' &nbsp; • &nbsp; 🕒 ' + item.time + '</div>';
  html += '    <p>' + item.description + '</p>';
  html += '    <div class="seat-bar"><div class="seat-bar-fill" style="width:' + fillPercent + '%"></div></div>';
  html += '    <div class="event-footer">';
  html += '      <span class="seat">' + seatText + '</span>';
  html += '      <button class="small-btn" ' + disabledAttr + ' onclick="openRegister(\'' + item.id + '\')">' + buttonText + '</button>';
  html += '    </div>';
  html += '  </div>';
  html += '</article>';

  return html;
}

function renderFeaturedEvents() {
  var container = document.getElementById("featuredEvents");
  if (!container) return;

  var cardsHtml = "";
  var limit = events.length > 3 ? 3 : events.length;

  for (var i = 0; i < limit; i++) {
    cardsHtml += createEventCardHTML(events[i]);
  }

  container.innerHTML = cardsHtml;
  updateStats();
}

function renderEvents() {
  var container = document.getElementById("allEvents");
  if (!container) return;

  var searchInput = document.getElementById("searchInput");
  var categoryFilter = document.getElementById("categoryFilter");
  var sortFilter = document.getElementById("sortFilter");

  var searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";
  var selectedCategory = categoryFilter ? categoryFilter.value : "all";
  var selectedSort = sortFilter ? sortFilter.value : "date";

  var filtered = [];

  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    var matchesSearch = (e.name + " " + e.description + " " + e.venue).toLowerCase().indexOf(searchTerm) !== -1;

    var matchesCategory = true;
    if (selectedCategory === "saved") {
      matchesCategory = isEventBookmarked(e.id);
    } else if (selectedCategory !== "all") {
      matchesCategory = (e.category === selectedCategory);
    }

    if (matchesSearch && matchesCategory) {
      filtered.push(e);
    }
  }

  if (selectedSort === "name") {
    filtered.sort(function(a, b) {
      return a.name.localeCompare(b.name);
    });
  } else if (selectedSort === "seats") {
    filtered.sort(function(a, b) {
      return (b.capacity - b.registrations) - (a.capacity - a.registrations);
    });
  } else {
    filtered.sort(function(a, b) {
      return a.date.localeCompare(b.date);
    });
  }

  if (filtered.length === 0) {
    container.innerHTML = '<div class="empty">No events match your search or filter. Try another keyword or category.</div>';
    return;
  }

  var allCardsHtml = "";
  for (var j = 0; j < filtered.length; j++) {
    allCardsHtml += createEventCardHTML(filtered[j]);
  }

  container.innerHTML = allCardsHtml;
}


// Student Registration, Entry Pass & Cancellation

function openRegister(eventId) {
  var eventItem = findEventById(eventId);
  if (!eventItem) return;

  if (eventItem.registrations >= eventItem.capacity) {
    toast("Sorry, this event is already full!");
    return;
  }

  if (isUserRegistered(eventId)) {
    toast("You are already registered for this event.");
    return;
  }

  document.getElementById("registerEventId").value = eventId;
  document.getElementById("registerTitle").textContent = eventItem.name;

  var seatsLeft = eventItem.capacity - eventItem.registrations;
  document.getElementById("registerDetails").textContent =
    eventItem.date + " at " + eventItem.time + " • " + eventItem.venue + " • " + seatsLeft + " seats remaining";

  document.getElementById("registerModal").classList.add("open");
}

function closeRegister() {
  document.getElementById("registerModal").classList.remove("open");
}

function submitRegistration(e) {
  e.preventDefault();

  var eventId = document.getElementById("registerEventId").value;
  var studentName = document.getElementById("studentName").value.trim();
  var studentEmail = document.getElementById("studentEmail").value.trim();
  var studentId = document.getElementById("studentId").value.trim();

  var currentEvent = findEventById(eventId);
  if (!currentEvent) return;

  if (isUserRegistered(eventId)) {
    toast("You have already registered.");
    return;
  }

  var newRecord = {
    id: "CC-" + Math.floor(100000 + Math.random() * 900000),
    eventId: eventId,
    name: studentName,
    email: studentEmail,
    studentId: studentId
  };

  registrations.push(newRecord);
  currentEvent.registrations += 1;

  saveData();

  document.getElementById("studentName").value = "";
  document.getElementById("studentEmail").value = "";
  document.getElementById("studentId").value = "";

  closeRegister();
  toast("Registration confirmed! 🎉");

  renderEvents();
  renderFeaturedEvents();
  updateStats();
}

function cancelRegistration(regId) {
  var confirmed = confirm("Cancel this event registration and release your seat?");
  if (!confirmed) return;

  var updatedList = [];
  for (var i = 0; i < registrations.length; i++) {
    if (registrations[i].id === regId) {
      var evt = findEventById(registrations[i].eventId);
      if (evt && evt.registrations > 0) {
        evt.registrations -= 1;
      }
    } else {
      updatedList.push(registrations[i]);
    }
  }

  registrations = updatedList;
  saveData();
  toast("Registration cancelled.");

  renderRegistrations();
  renderEvents();
  renderFeaturedEvents();
  updateStats();
}

function openPassModal(regId) {
  var reg = null;
  for (var i = 0; i < registrations.length; i++) {
    if (registrations[i].id === regId) {
      reg = registrations[i];
      break;
    }
  }

  if (!reg) return;
  var evt = findEventById(reg.eventId);
  if (!evt) return;

  document.getElementById("passEventName").textContent = evt.name;

  var html = "";
  html += '<div class="pass-row"><span>Pass ID</span><strong>' + reg.id + '</strong></div>';
  html += '<div class="pass-row"><span>Student Name</span><strong>' + reg.name + '</strong></div>';
  html += '<div class="pass-row"><span>Student ID</span><strong>' + reg.studentId + '</strong></div>';
  html += '<div class="pass-row"><span>Date & Time</span><strong>' + evt.date + ' • ' + evt.time + '</strong></div>';
  html += '<div class="pass-row"><span>Venue</span><strong>' + evt.venue + '</strong></div>';
  html += '<div class="pass-row"><span>Entry Status</span><strong style="color:var(--green)">VERIFIED ✓</strong></div>';

  document.getElementById("passContent").innerHTML = html;
  document.getElementById("passModal").classList.add("open");
}

function closePassModal() {
  document.getElementById("passModal").classList.remove("open");
}

function renderRegistrations() {
  var box = document.getElementById("myRegistrations");
  if (!box) return;

  if (registrations.length === 0) {
    box.innerHTML = '<div class="empty"><h3>No registrations yet</h3><p>Explore events and register for your first campus experience.</p><button class="primary-btn" onclick="showPage(\'events\')">Explore Events</button></div>';
    return;
  }

  var html = "";
  for (var i = registrations.length - 1; i >= 0; i--) {
    var reg = registrations[i];
    var evt = findEventById(reg.eventId);

    if (evt) {
      html += '<div class="reg-card">';
      html += '  <div>';
      html += '    <h3>' + evt.name + '</h3>';
      html += '    <p>' + evt.date + ' • ' + evt.time + ' • ' + evt.venue + '</p>';
      html += '    <p>Registered as <strong>' + reg.name + '</strong> (ID: ' + reg.studentId + ') • Pass: <strong>' + reg.id + '</strong></p>';
      html += '  </div>';
      html += '  <div class="reg-actions">';
      html += '    <span class="status">CONFIRMED</span>';
      html += '    <button class="edit-btn" onclick="openPassModal(\'' + reg.id + '\')">View Pass</button>';
      html += '    <button class="delete-btn" onclick="cancelRegistration(\'' + reg.id + '\')">Cancel</button>';
      html += '  </div>';
      html += '</div>';
    }
  }

  box.innerHTML = html;
}


// Organizer / Admin Dashboard

function updateStats() {
  var totalRegistrations = 0;
  var totalAvailableSeats = 0;
  var categoriesFound = [];

  for (var i = 0; i < events.length; i++) {
    totalRegistrations += events[i].registrations;
    var left = events[i].capacity - events[i].registrations;
    if (left > 0) totalAvailableSeats += left;

    if (categoriesFound.indexOf(events[i].category) === -1) {
      categoriesFound.push(events[i].category);
    }
  }

  var heroEvents = document.getElementById("heroEventCount");
  var heroRegs = document.getElementById("heroRegCount");
  if (heroEvents) heroEvents.textContent = events.length;
  if (heroRegs) heroRegs.textContent = totalRegistrations;

  var statEvents = document.getElementById("statEvents");
  var statRegs = document.getElementById("statRegs");
  var statSeats = document.getElementById("statSeats");
  var statCats = document.getElementById("statCategories");
  if (statEvents) statEvents.textContent = events.length;
  if (statRegs) statRegs.textContent = totalRegistrations;
  if (statSeats) statSeats.textContent = totalAvailableSeats;
  if (statCats) statCats.textContent = categoriesFound.length;
}

function renderAdmin() {
  updateStats();

  var countSpan = document.getElementById("tableCount");
  if (countSpan) countSpan.textContent = events.length + " events";

  var tbody = document.getElementById("adminTable");
  if (!tbody) return;

  var rowsHtml = "";
  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    var leftSeats = e.capacity - e.registrations;
    if (leftSeats < 0) leftSeats = 0;

    rowsHtml += '<tr>';
    rowsHtml += '  <td><strong>' + e.name + '</strong><br><small>' + e.venue + '</small></td>';
    rowsHtml += '  <td>' + e.date + '<br>' + e.time + '</td>';
    rowsHtml += '  <td>' + e.category + '</td>';
    rowsHtml += '  <td>' + leftSeats + ' / ' + e.capacity + '</td>';
    rowsHtml += '  <td>' + e.registrations + '</td>';
    rowsHtml += '  <td>';
    rowsHtml += '    <div class="actions">';
    rowsHtml += '      <button class="view-btn" onclick="openAttendeesModal(\'' + e.id + '\')">Attendees</button>';
    rowsHtml += '      <button class="edit-btn" onclick="editEvent(\'' + e.id + '\')">Edit</button>';
    rowsHtml += '      <button class="delete-btn" onclick="deleteEvent(\'' + e.id + '\')">Delete</button>';
    rowsHtml += '    </div>';
    rowsHtml += '  </td>';
    rowsHtml += '</tr>';
  }

  tbody.innerHTML = rowsHtml;
}

function openAttendeesModal(eventId) {
  var evt = findEventById(eventId);
  if (!evt) return;

  var eventRegs = [];
  for (var i = 0; i < registrations.length; i++) {
    if (registrations[i].eventId === eventId) {
      eventRegs.push(registrations[i]);
    }
  }

  document.getElementById("attendeesTitle").textContent = evt.name;
  document.getElementById("attendeesSubtitle").textContent =
    "Total count: " + evt.registrations + " (" + eventRegs.length + " booked on this device)";

  var listBox = document.getElementById("attendeesList");
  if (eventRegs.length === 0) {
    listBox.innerHTML = '<div class="empty">No individual student bookings recorded on this browser yet.</div>';
  } else {
    var listHtml = "";
    for (var j = 0; j < eventRegs.length; j++) {
      var r = eventRegs[j];
      listHtml += '<div class="attendee-item">';
      listHtml += '  <div><strong>' + r.name + '</strong><br><small>' + r.email + '</small></div>';
      listHtml += '  <span>ID: ' + r.studentId + '</span>';
      listHtml += '</div>';
    }
    listBox.innerHTML = listHtml;
  }

  document.getElementById("exportCsvBtn").onclick = function() {
    exportEventCsv(evt, eventRegs);
  };

  document.getElementById("attendeesModal").classList.add("open");
}

function closeAttendeesModal() {
  document.getElementById("attendeesModal").classList.remove("open");
}

function exportEventCsv(evt, eventRegs) {
  var csv = "Pass ID,Student Name,Email,Student ID,Event\n";
  for (var i = 0; i < eventRegs.length; i++) {
    var r = eventRegs[i];
    csv += '"' + r.id + '","' + r.name + '","' + r.email + '","' + r.studentId + '","' + evt.name + '"\n';
  }

  var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = evt.name.replace(/\s+/g, "_") + "_Attendees.csv";
  link.click();
  toast("Attendee CSV downloaded!");
}

function openEventModal() {
  document.getElementById("eventForm").reset();
  document.getElementById("eventId").value = "";
  document.getElementById("modalTitle").textContent = "Create event";
  document.getElementById("eventModal").classList.add("open");
}

function closeModal() {
  document.getElementById("eventModal").classList.remove("open");
}

function editEvent(eventId) {
  var evt = findEventById(eventId);
  if (!evt) return;

  document.getElementById("eventId").value = evt.id;
  document.getElementById("modalTitle").textContent = "Edit event";
  document.getElementById("eventName").value = evt.name;
  document.getElementById("eventDate").value = evt.date;
  document.getElementById("eventTime").value = evt.time;
  document.getElementById("eventCategory").value = evt.category;
  document.getElementById("eventCapacity").value = evt.capacity;
  document.getElementById("eventVenue").value = evt.venue;
  document.getElementById("eventImage").value = evt.image || "";
  document.getElementById("eventDescription").value = evt.description;

  document.getElementById("eventModal").classList.add("open");
}

function saveEvent(e) {
  e.preventDefault();

  var id = document.getElementById("eventId").value;
  var name = document.getElementById("eventName").value.trim();
  var date = document.getElementById("eventDate").value;
  var time = document.getElementById("eventTime").value;
  var category = document.getElementById("eventCategory").value;
  var capacity = parseInt(document.getElementById("eventCapacity").value, 10);
  var venue = document.getElementById("eventVenue").value.trim();
  var customImage = document.getElementById("eventImage").value.trim();
  var description = document.getElementById("eventDescription").value.trim();

  var finalImage = customImage !== "" ? customImage : (categoryImages[category] || categoryImages.Technology);

  if (id) {
    var existing = findEventById(id);
    if (existing) {
      existing.name = name;
      existing.date = date;
      existing.time = time;
      existing.category = category;
      existing.capacity = capacity;
      existing.venue = venue;
      existing.image = finalImage;
      existing.description = description;
      toast("Event updated successfully!");
    }
  } else {
    var newEvent = {
      id: "evt_" + Date.now(),
      name: name,
      date: date,
      time: time,
      category: category,
      capacity: capacity,
      venue: venue,
      image: finalImage,
      description: description,
      registrations: 0
    };
    events.push(newEvent);
    toast("New event created!");
  }

  saveData();
  closeModal();
  renderAdmin();
  renderFeaturedEvents();
}

function deleteEvent(eventId) {
  var evt = findEventById(eventId);
  if (!evt) return;

  var userConfirmed = confirm('Are you sure you want to delete "' + evt.name + '"?');
  if (!userConfirmed) return;

  var updatedEvents = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].id !== eventId) {
      updatedEvents.push(events[i]);
    }
  }
  events = updatedEvents;

  var updatedRegistrations = [];
  for (var j = 0; j < registrations.length; j++) {
    if (registrations[j].eventId !== eventId) {
      updatedRegistrations.push(registrations[j]);
    }
  }
  registrations = updatedRegistrations;

  saveData();
  toast("Event deleted.");
  renderAdmin();
  renderFeaturedEvents();
}


// Event Listeners & Initial Bootstrap

window.addEventListener("click", function(event) {
  if (event.target.classList.contains("modal-backdrop")) {
    event.target.classList.remove("open");
  }
});

renderFeaturedEvents();
updateStats();
