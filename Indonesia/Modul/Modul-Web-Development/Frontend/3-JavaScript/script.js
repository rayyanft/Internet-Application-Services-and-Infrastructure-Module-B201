const statusText = document.getElementById("status");
const statusButton = document.getElementById("status-button");

statusButton.addEventListener("click", () => {
  statusText.textContent = "Silakan periksa jadwal resmi laboratorium.";
});
