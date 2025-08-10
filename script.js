function checkLeapYear() {
  const input = document.getElementById("yearInput").value.trim();
  const year = Number(input);
  const resultBox = document.getElementById("result");

  if (isNaN(year)) {
    resultBox.textContent = "❌ Please enter a valid year.";
    resultBox.style.color = "red";
    return;
  }

  if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    resultBox.textContent = `✅ The year ${year} is a Leap Year.`;
    resultBox.style.color = "green";
  } else {
    resultBox.textContent = `❌ The year ${year} is NOT a Leap Year.`;
    resultBox.style.color = "crimson";
  }
}

function toggleDarkMode() {
  const body = document.body;
  const icon = document.querySelector("#modeToggle i");

  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }

  localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
}

// 🧠 Auto apply theme on load
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const body = document.body;
  const icon = document.querySelector("#modeToggle i");

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    body.classList.add("dark");
    icon.classList.replace("fa-moon", "fa-sun");
  }
});
