// Newsletter form: validates the email and shows a clear message.
const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const msg = document.getElementById("form-msg");

// Simple email pattern: text@text.text
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showMessage(text, type) {
  msg.textContent = text;
  msg.className = "form-msg " + type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // no backend yet, so stop the page reload
  const email = emailInput.value.trim();

  if (email === "") {
    emailInput.classList.add("invalid");
    showMessage("Enter your email address.", "error");
    return;
  }
  if (!EMAIL_PATTERN.test(email)) {
    emailInput.classList.add("invalid");
    showMessage("That email looks incomplete. Use a format like name@example.com.", "error");
    return;
  }

  emailInput.classList.remove("invalid");
  showMessage("Thanks! We'll send launch offers to " + email + ".", "ok");
  form.reset();
});

// Clear the error style as soon as the user starts typing again
emailInput.addEventListener("input", function () {
  emailInput.classList.remove("invalid");
});
