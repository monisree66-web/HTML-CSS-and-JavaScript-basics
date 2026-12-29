const form = document.getElementById("contact");
const status = document.getElementById("status");

// Each rule returns an error message, or "" when the value is valid.
const rules = {
  name: v => v.length >= 2 ? "" : "Enter at least 2 characters.",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email, like name@example.com.",
  phone: v => v === "" || /^\d{10}$/.test(v) ? "" : "Enter exactly 10 digits.",
  message: v => v.length >= 10 ? "" : "Write at least 10 characters."
};

function validate(id) {
  const field = document.getElementById(id);
  const error = rules[id](field.value.trim());
  document.getElementById(id + "-error").textContent = error;
  field.classList.toggle("invalid", error !== "");
  field.setAttribute("aria-invalid", error !== "");
  return error === "";
}

Object.keys(rules).forEach(id =>
  document.getElementById(id).addEventListener("blur", () => validate(id)));

form.addEventListener("submit", event => {
  event.preventDefault();
  const results = Object.keys(rules).map(validate);
  if (results.every(Boolean)) {
    status.textContent = "All fields are valid. (Demo: nothing is sent to a server.)";
    form.reset();
  } else {
    status.textContent = "";
    form.querySelector(".invalid").focus();
  }
});
