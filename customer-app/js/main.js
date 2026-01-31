document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".login-form");

  // προσωρινά demo credentials
  const DEMO_USER = "customer";
  const DEMO_PASS = "1234";

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === DEMO_USER && password === DEMO_PASS) {
      alert("Επιτυχής σύνδεση!");
      // εδώ αργότερα redirect σε dashboard
      // window.location.href = "dashboard.html";
    } else {
      alert("Λάθος username ή password");
    }
  });
});
