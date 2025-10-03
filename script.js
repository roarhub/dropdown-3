const menuIcon = document.getElementById("menu-icon");
const sidebar = document.getElementById("sidebar");

menuIcon.addEventListener("click", toggleSidebar);

function toggleSidebar() {
  sidebar.classList.toggle("hide");
}