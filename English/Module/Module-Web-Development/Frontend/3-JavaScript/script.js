const statusText = document.getElementById("status");
const statusButton = document.getElementById("status-button");

statusButton.addEventListener("click", () => {
  statusText.textContent = "Please consult the official laboratory operating schedule.";
});
