const form = document.getElementById("signup-form");
const input = document.getElementById("email");
const status = document.getElementById("form-status");
const button = form.querySelector("button");

// We show our own validation messages; without JS the browser's still apply.
form.noValidate = true;

function setStatus(message, kind) {
  status.textContent = message;
  status.className = "status" + (kind ? " " + kind : "");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = input.value.trim();
  if (!email || !input.checkValidity()) {
    form.classList.add("invalid");
    setStatus("Enter a valid email address.", "error");
    input.focus();
    return;
  }
  form.classList.remove("invalid");

  button.disabled = true;
  setStatus("Sending…");

  try {
    const res = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });

    if (res.ok) {
      form.reset();
      setStatus("You're on the list. We'll be in touch.", "success");
      input.disabled = true;
      button.disabled = true;
    } else {
      const data = await res.json().catch(() => null);
      const message = data?.errors?.[0]?.message || "Something went wrong. Try again.";
      setStatus(message, "error");
      button.disabled = false;
    }
  } catch (err) {
    setStatus("Network error. Try again.", "error");
    button.disabled = false;
  }
});

input.addEventListener("input", () => {
  if (form.classList.contains("invalid")) {
    form.classList.remove("invalid");
    setStatus("");
  }
});
