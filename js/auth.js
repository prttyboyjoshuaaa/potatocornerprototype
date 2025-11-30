const MOCK_EMAIL = "joshua@example.com";
const MOCK_PASSWORD = "joshua123";

function openModal(type) {
  document.getElementById(type + "Modal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(type) {
  document.getElementById(type + "Modal").classList.remove("active");
  document.body.style.overflow = "auto";
  hideNotification(type);
}

function switchModal(from, to) {
  closeModal(from);
  setTimeout(() => openModal(to), 300);
}

function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  const button = input.nextElementSibling;

  if (input.type === "password") {
    input.type = "text";
    button.textContent = "🙈";
  } else {
    input.type = "password";
    button.textContent = "👁️";
  }
}

function showNotification(type, message, isSuccess) {
  const notification = document.getElementById(type + "-notification");
  const icon = notification.querySelector(".notification-icon");
  const text = notification.querySelector(".notification-text");

  notification.classList.remove("success", "error");
  notification.classList.add(isSuccess ? "success" : "error");

  icon.textContent = isSuccess ? "✓" : "✕";
  text.textContent = message;

  notification.classList.add("show");

  setTimeout(() => {
    hideNotification(type);
  }, 5000);
}

function hideNotification(type) {
  const notification = document.getElementById(type + "-notification");
  notification.classList.remove("show");
}

function handleSignIn(e) {
  e.preventDefault();

  const email = document.getElementById("signin-email").value;
  const password = document.getElementById("signin-password").value;

  if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
    showNotification("signin", "Login successful! Welcome back!", true);

    setTimeout(() => {
      closeModal("signin");
      document.getElementById("signin-email").value = "";
      document.getElementById("signin-password").value = "";
    }, 2000);
  } else {
    showNotification(
      "signin",
      "Invalid email or password. Please try again.",
      false
    );
  }
}

function handleSignUp(e) {
  e.preventDefault();

  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  if (!name || !email || !password) {
    showNotification("signup", "Please fill in all fields!", false);
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification("signup", "Please enter a valid email address!", false);
    return;
  }

  if (password.length < 6) {
    showNotification(
      "signup",
      "Password must be at least 6 characters long!",
      false
    );
    return;
  }

  showNotification(
    "signup",
    `Welcome, ${name}! Your account has been created successfully.`,
    true
  );

  setTimeout(() => {
    closeModal("signup");
    document.getElementById("signup-name").value = "";
    document.getElementById("signup-email").value = "";
    document.getElementById("signup-password").value = "";
  }, 2500);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        const modalId = overlay.id.replace("Modal", "");
        closeModal(modalId);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach((modal) => {
        const modalId = modal.id.replace("Modal", "");
        closeModal(modalId);
      });
    }
  });
});