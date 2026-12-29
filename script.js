
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

const status = document.getElementById("monitorStatus");

startBtn.addEventListener("click", function() {
  status.innerText = "Monitoring started (Demo)";
  status.style.background = "#d9fbe5";
  status.style.color = "#16803c";
});

stopBtn.addEventListener("click", function() {
  status.innerText = "Monitoring stopped";
  status.style.background = "#fff4d6";
  status.style.color = "#9a6500";
});
document.getElementById("checkBtn").onclick = function() {

  document.getElementById("slot1").innerText =
    "Demo: Availability not connected";

  document.getElementById("slot2").innerText =
    "Demo: Availability not connected";

};

const notifyBtn = document.getElementById("notifyBtn");

notifyBtn.onclick = async function() {

  if (!("Notification" in window)) {
    alert("Notifications are not supported");
    return;
  }

  let permission = Notification.permission;

  if (permission === "default") {
    permission = await Notification.requestPermission();
  }

  if (permission !== "granted") {
    alert("Please allow notification permission.");
    return;
  }

  if (!("serviceWorker" in navigator)) {
    alert("Service Worker is not supported.");
    return;
  }

  try {
    alert("Button clicked! Notification test started.");
    const registration = await navigator.serviceWorker.ready;
    
    alert("Service Worker is ready!");

    await registration.showNotification(
      "Blinkit Slot Assistant 🔔",
      {
        body: "Congratulations! Your test notification is working.",
        tag: "test-notification"
      }
    );

  } catch (error) {
    alert("Notification error: " + error.message);
    console.log(error);
  }

};
