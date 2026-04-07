// ----------------------------------------------------
// MODAL ALERT FUNCTIONS
// ----------------------------------------------------

function triggerAlert() {
    const modal = document.getElementById("alert-modal");
    modal.style.display = "flex";

    // Add alert to recent logs
    addAlert(
        "New SOS emergency alert triggered by user interface."
    );
}

function closeAlert() {
    const modal = document.getElementById("alert-modal");
    modal.style.display = "none";
}

// ----------------------------------------------------
// ADD EVENT LOG TO LIST
// ----------------------------------------------------

function addAlert(message) {
    const list = document.getElementById("alert-list");

    const time = new Date().toLocaleTimeString();

    const li = document.createElement("li");
    li.className = "alert-item alert-critical";
    li.innerHTML = `
        <span class="time">${time}</span>
        <span class="msg">${message}</span>
    `;

    list.prepend(li);
}