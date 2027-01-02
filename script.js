
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const status = document.getElementById("monitorStatus");
const notifyBtn = document.getElementById("notifyBtn");
const checkBtn = document.getElementById("checkBtn");

const dateInput = document.getElementById("dateInput");
const addDateBtn = document.getElementById("addDateBtn");
const selectedDatesBox = document.getElementById("selectedDates");

const shift1Checkbox = document.getElementById("shift1");
const shift2Checkbox = document.getElementById("shift2");

const dateShiftDashboard =
  document.getElementById("dateShiftDashboard");

// STATISTICS DASHBOARD

const statisticsBox = document.createElement("div");
statisticsBox.id = "statisticsDashboard";

statisticsBox.innerHTML = `
  <h3>📊 Slot Statistics</h3>

  <div class="statistics-grid">

    <div class="stat-card">
      <span>Total Dates</span>
      <h2 id="totalDatesCount">0</h2>
    </div>

    <div class="stat-card">
      <span>Available</span>
      <h2 id="availableCount">0</h2>
    </div>

    <div class="stat-card">
      <span>Booked</span>
      <h2 id="bookedCount">0</h2>
    </div>

    <div class="stat-card">
      <span>Slot Full</span>
      <h2 id="fullCount">0</h2>
    </div>

  </div>
`;

dateShiftDashboard.parentNode.insertBefore(
  statisticsBox,
  dateShiftDashboard
);

function updateStatistics() {
  let available = 0;
  let booked = 0;
  let full = 0;

  Object.values(shiftStatuses).forEach(function(value) {
    if (value === "Available") available++;
    if (value === "Booked") booked++;
    if (value === "Slot Full") full++;
  });

  document.getElementById("totalDatesCount").textContent =
    selectedDates.length;

  document.getElementById("availableCount").textContent =
    available;

  document.getElementById("bookedCount").textContent =
    booked;

  document.getElementById("fullCount").textContent =
    full;
}


// MONITORING

let monitoringTimer = null;

async function sendNotification(message) {
  try {
    if (!("Notification" in window)) return;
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

stopBtn.addEventListener("click", function() {
  clearInterval(monitoringTimer);
  monitoringTimer = null;

  status.innerText = "Monitoring stopped";
  status.style.background = "#fff4d6";
  status.style.color = "#9a6500";
});

checkBtn.onclick = function() {
  document.getElementById("slot1").innerText =
    "Demo: Availability not connected";

  document.getElementById("slot2").innerText =
    "Demo: Availability not connected";
};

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

// LOAD SAVED DATES

let selectedDates = [];

try {
  selectedDates = JSON.parse(
    localStorage.getItem("blinkitSelectedDates") || "[]"
  );

  if (!Array.isArray(selectedDates)) selectedDates = [];
} catch (error) {
  selectedDates = [];
}

function saveDates() {
  localStorage.setItem(
    "blinkitSelectedDates",
    JSON.stringify(selectedDates)
  );
}

// LOAD SAVED SHIFTS

let savedShifts = [];

try {
  savedShifts = JSON.parse(
    localStorage.getItem("blinkitPreferredShifts") || "[]"
  );

  if (!Array.isArray(savedShifts)) savedShifts = [];
} catch (error) {
  savedShifts = [];
}

shift1Checkbox.checked =
  savedShifts.includes("09AM-01PM");

shift2Checkbox.checked =
  savedShifts.includes("02PM-06PM");

function savePreferredShifts() {
  const shifts = [];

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

shift1Checkbox.addEventListener("change", savePreferredShifts);
shift2Checkbox.addEventListener("change", savePreferredShifts);

// LOAD SAVED SHIFT STATUSES

let shiftStatuses = {};

try {
  shiftStatuses = JSON.parse(
    localStorage.getItem("blinkitShiftStatuses") || "{}"
  );

  if (
    !shiftStatuses ||
    typeof shiftStatuses !== "object" ||
    Array.isArray(shiftStatuses)
  ) {
    shiftStatuses = {};
  }
} catch (error) {
  shiftStatuses = {};
}

function saveShiftStatuses() {
  localStorage.setItem(
    "blinkitShiftStatuses",
    JSON.stringify(shiftStatuses)
  );
}

// DATE-WISE SHIFT DASHBOARD


function createShiftRow(date, shiftId, shiftName) {
  const row = document.createElement("div");
  row.className = "shift-status-row";

  const label = document.createElement("p");
  label.textContent = shiftName;

  const select = document.createElement("select");

  const options = [
    "Waiting",
    "Available",
    "Booked",
    "Slot Full"
  ];

  options.forEach(function(option) {
    const item = document.createElement("option");
    item.value = option;
    item.textContent = option;
    select.appendChild(item);
  });

  const key = date + "_" + shiftId;

  select.value = shiftStatuses[key] || "Waiting";

  // UPDATE STATUS COLOUR
  function updateStatusColor() {
    select.className = "status-select";

    if (select.value === "Waiting") {
      select.classList.add("status-waiting");
    } else if (select.value === "Available") {
      select.classList.add("status-available");
    } else if (select.value === "Booked") {
      select.classList.add("status-booked");
    } else if (select.value === "Slot Full") {
      select.classList.add("status-full");
    }
  }

  updateStatusColor();

  select.addEventListener("change", function() {
    shiftStatuses[key] = select.value;
    saveShiftStatuses();
    updateStatusColor();
  });
  updateStatistics();

  row.appendChild(label);
  row.appendChild(select);

  return row;
}
function showDateShiftDashboard() {
  dateShiftDashboard.innerHTML = "";

  if (selectedDates.length === 0) {
    dateShiftDashboard.textContent =
      "Please add a monitoring date first.";
    return;
  }

  selectedDates.forEach(function(date) {
    const dateCard = document.createElement("div");
    dateCard.className = "date-shift-card";

    const heading = document.createElement("h3");
    heading.textContent = "📅 " + date;

    dateCard.appendChild(heading);

    dateCard.appendChild(
      createShiftRow(
        date,
        "09AM-01PM",
        "☀️ 09 AM - 01 PM"
      )
    );

    dateCard.appendChild(
      createShiftRow(
        date,
        "02PM-06PM",
        "☀️ 02 PM - 06 PM"
      )
    );

    dateShiftDashboard.appendChild(dateCard);
  });
}

// SHOW SAVED DATES

function showSelectedDates() {
  selectedDatesBox.innerHTML = "";

  selectedDates.forEach(function(date) {
    const item = document.createElement("div");
    const dateText = document.createElement("span");
    const removeBtn = document.createElement("button");

    dateText.textContent = date;
    removeBtn.textContent = "Remove";
    removeBtn.type = "button";

    removeBtn.addEventListener("click", function() {
      selectedDates = selectedDates.filter(d => d !== date);

      saveDates();
      showSelectedDates();
      showDateShiftDashboard();
    });

    item.appendChild(dateText);
    item.appendChild(removeBtn);
    selectedDatesBox.appendChild(item);
  });
}

// ADD DATE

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
  showDateShiftDashboard();

  dateInput.value = "";
});

// INITIAL DISPLAY

showSelectedDates();
showDateShiftDashboard();

console.log("Slot Assistant loaded successfully!");

// SHIFT REMINDER SYSTEM

const reminderToggle = document.getElementById("reminderToggle");
const reminderStatus = document.getElementById("reminderStatus");

let reminderEnabled =
  localStorage.getItem("blinkitReminderEnabled") === "true";

function updateReminderButton() {
  reminderToggle.textContent = reminderEnabled
    ? "Disable Shift Reminder"
    : "Enable Shift Reminder";

  reminderStatus.textContent = reminderEnabled
    ? "Reminder is ON 🔔"
    : "Reminder is currently OFF";
}

reminderToggle.addEventListener("click", async function() {
  if (!reminderEnabled) {
    if (!("Notification" in window)) {
      reminderStatus.textContent = "Notifications are not supported.";
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      reminderStatus.textContent = "Please allow notifications.";
      return;
    }

    reminderEnabled = true;
  } else {
    reminderEnabled = false;
  }

  localStorage.setItem(
    "blinkitReminderEnabled",
    reminderEnabled
  );

  updateReminderButton();
});

function checkShiftReminders() {
  if (!reminderEnabled || Notification.permission !== "granted") {
    return;
  }

  const now = new Date();

  selectedDates.forEach(function(dateString) {
    const parts = dateString.split("-").map(Number);

    const shifts = [
      {
        id: "shift1",
        hour: 9,
        minute: 0,
        name: "09 AM - 01 PM"
      },
      {
        id: "shift2",
        hour: 14,
        minute: 0,
        name: "02 PM - 06 PM"
      }
    ];

    shifts.forEach(function(shift) {
      const checkbox = shift.id === "shift1"
        ? shift1Checkbox
        : shift2Checkbox;

      if (!checkbox.checked) return;

      const shiftStart = new Date(
        parts[0],
        parts[1] - 1,
        parts[2],
        shift.hour,
        shift.minute
      );

      const reminderTime = shiftStart.getTime() - 30 * 60 * 1000;
      const currentTime = now.getTime();

      const reminderKey =
        "blinkitReminderSent_" + dateString + "_" + shift.id;

      if (
        currentTime >= reminderTime &&
        currentTime < reminderTime + 60 * 1000 &&
        !localStorage.getItem(reminderKey)
      ) {
        sendNotification(
          "Your Blinkit shift " + shift.name +
          " starts in 30 minutes!"
        );

        localStorage.setItem(reminderKey, "true");
      }
    });
  });
}

updateReminderButton();

setInterval(checkShiftReminders, 15000);
