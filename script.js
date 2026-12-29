
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const status = document.getElementById("monitorStatus");
const notifyBtn = document.getElementById("notifyBtn");
const checkBtn = document.getElementById("checkBtn");

let monitoringTimer = null;

// Notification function
async function sendNotification(message) {
  try {
    if (Notification.permission !== "granted") return;

    const registration = await navigator.serviceWorker.ready;

    await registration.showNotification(
      "Blinkit Slot Assistant 🔔",
      {
        body: message,
        tag: "demo-slot-check"
      }
    );
  } catch (error) {
    console.log("Notification error:", error);
  }
}

// Start monitoring
startBtn.addEventListener("click", function() {
  if (monitoringTimer !== null) return;

  status.innerText = "Demo monitoring started";
  status.style.background = "#d9fbe5";
  status.style.color = "#16803c";

  monitoringTimer = setInterval(function() {
    status.innerText = "Automatic demo check completed!";

    sendNotification("Automatic demo check completed! 🔔");
  }, 30000);
});

// Stop monitoring
stopBtn.addEventListener("click", function() {
  clearInterval(monitoringTimer);
  monitoringTimer = null;

  status.innerText = "Monitoring stopped";
  status.style.background = "#fff4d6";
  status.style.color = "#9a6500";
});

// Demo status
checkBtn.onclick = function() {
  document.getElementById("slot1").innerText =
    "Demo: Availability not connected";

  document.getElementById("slot2").innerText =
    "Demo: Availability not connected";
};

// Test notification
notifyBtn.onclick = async function() {
  if (!("Notification" in window)) {
    alert("Notifications not supported");
    return;
  }

  let permission = Notification.permission;

  if (permission === "default") {
    permission = await Notification.requestPermission();
  }

  if (permission === "granted") {
    await sendNotification("Your test notification is working! 🔔");
  } else {
    alert("Please allow notifications.");
  }
};

// Multiple date selection
const dateInput = document.getElementById("dateInput");
const addDateBtn = document.getElementById("addDateBtn");
const selectedDatesBox = document.getElementById("selectedDates");


const dateInput = document.getElementById("dateInput");
const addDateBtn = document.getElementById("addDateBtn");
const selectedDatesBox = document.getElementById("selectedDates");

// Load previously saved dates
let selectedDates = JSON.parse(
  localStorage.getItem("blinkitSelectedDates") || "[]"
);

// Save dates
function saveDates() {
  localStorage.setItem(
    "blinkitSelectedDates",
    JSON.stringify(selectedDates)
  );
}

// Add date
addDateBtn.addEventListener("click", function() {
  const date = dateInput.value;

  if (!date) {
    alert("Please select a date first!");
    return;
  }

  if (selectedDates.includes(date)) {
    alert("This date is already added!");
    return;
  }

  selectedDates.push(date);
  saveDates();
  showSelectedDates();
  dateInput.value = "";
});

// Display dates
function showSelectedDates() {
  selectedDatesBox.innerHTML = "";

  selectedDates.forEach(function(date) {
    const item = document.createElement("div");

    item.innerHTML = `
      <span>${date}</span>
      <button type="button">Remove</button>
    `;

    item.querySelector("button").addEventListener("click", function() {
      selectedDates = selectedDates.filter(d => d !== date);
      saveDates();
      showSelectedDates();
    });

    selectedDatesBox.appendChild(item);
  });
}

// Show saved dates when website opens
showSelectedDates();


addDateBtn.addEventListener("click", function() {
  const date = dateInput.value;

  if (!date) {
    alert("Please select a date first!");
    return;
  }

  if (selectedDates.includes(date)) {
    alert("This date is already added!");
    return;
  }

  selectedDates.push(date);
  showSelectedDates();
  dateInput.value = "";
});

// Display selected dates
function showSelectedDates() {
  selectedDatesBox.innerHTML = "";

  selectedDates.forEach(function(date) {
    const item = document.createElement("div");

    item.innerHTML = `
      <span>${date}</span>
      <button type="button">Remove</button>
    `;

    item.querySelector("button").addEventListener("click", function() {
      selectedDates = selectedDates.filter(d => d !== date);
      showSelectedDates();
    });

    selectedDatesBox.appendChild(item);
  });
}

// Preferred Shift Selection

const shift1Checkbox = document.getElementById("shift1");
const shift2Checkbox = document.getElementById("shift2");

// Load saved shifts
const savedShifts = JSON.parse(
  localStorage.getItem("blinkitPreferredShifts") || "[]"
);

// Restore previous selection
shift1Checkbox.checked = savedShifts.includes("09AM-01PM");
shift2Checkbox.checked = savedShifts.includes("02PM-06PM");

// Save selected shifts
function savePreferredShifts() {
  let shifts = [];

  if (shift1Checkbox.checked) {
    shifts.push("09AM-01PM");
  }

  if (shift2Checkbox.checked) {
    shifts.push("02PM-06PM");
  }

  localStorage.setItem(
    "blinkitPreferredShifts",
    JSON.stringify(shifts)
  );
}

// Listen for changes
shift1Checkbox.addEventListener("change", savePreferredShifts);
shift2Checkbox.addEventListener("change", savePreferredShifts);

