const navItems = document.querySelectorAll(".nav-item");
const pageTitle = document.getElementById("pageTitle");
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const toast = document.getElementById("toast");
const addDevice = document.getElementById("addDevice");

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");

    const section = item.dataset.section;
    if (section && section !== "Overview") {
      pageTitle.textContent = section;
    } else {
      pageTitle.textContent = "Good morning, Alex";
    }
    sidebar.classList.remove("open");
  });
});

menuButton.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

addDevice.addEventListener("click", () => {
  toast.textContent = "Device setup started";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2400);
});

document.querySelectorAll(".text-button, .icon-button").forEach((button) => {
  button.addEventListener("click", () => {
    toast.textContent = button.classList.contains("icon-button")
      ? "No new notifications"
      : "Opening all devices";
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2400);
  });
});

const dateElement = document.getElementById("currentDate");
const now = new Date();
dateElement.textContent = now
  .toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
  .toUpperCase();
