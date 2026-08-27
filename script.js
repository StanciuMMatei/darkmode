const btn = document.getElementById("darkmode-toggle");

if (localStorage.getItem("darkmode") === "enabled") {
  document.body.classList.add("dark-mode");
}

btn.onclick = () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkmode", "enabled");
  } else {
    localStorage.setItem("darkmode", "disabled");
  }
};
