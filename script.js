/* Elements */
const usernameInput = document.getElementById("input");
const passwordInput = document.getElementById("pswd");
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const popup = document.getElementById("popup");

/* Users data */
let users = JSON.parse(localStorage.getItem("users")) || [];

/* Message helper */
function showMessage(text, type = "info") {
  const old = document.querySelector(".message");
  if (old) old.remove();

  const msg = document.createElement("div");
  msg.className = `message ${type}`;
  msg.textContent = text;

  document.querySelector("#app").insertBefore(
    msg,
    document.querySelector("input")
  );

  setTimeout(() => msg.remove(), 3000);
}

/* Login popup */
function showLoginPopup() {
  popup.classList.remove("hidden");

  setTimeout(() => {
    popup.classList.add("hidden");
  }, 2000);
}

/* Validation */
function validate() {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username) {
    showMessage("Enter username or email", "error");
    return null;
  }

  if (!password || password.length < 6) {
    showMessage("Password must be at least 6 characters", "error");
    return null;
  }

  return { username, password };
}

/* Login */
function login() {
  const data = validate();
  if (!data) return;

  const user = users.find(
    u =>
      (u.username === data.username || u.email === data.username) &&
      u.password === data.password
  );

  if (!user) {
    showMessage("Invalid credentials", "error");
    return;
  }

  sessionStorage.setItem("currentUser", JSON.stringify(user));
  showLoginPopup();

  setTimeout(() => {
    window.location.href = "main.html";
  }, 1000);
}

/* Signup */
function signup() {
  const data = validate();
  if (!data) return;

  const exists = users.find(
    u => u.username === data.username || u.email === data.username
  );

  if (exists) {
    showMessage("User already exists", "error");
    return;
  }

  users.push({
    id: Date.now(),
    username: data.username.includes("@") ? null : data.username,
    email: data.username.includes("@") ? data.username : null,
    password: data.password
  });

  localStorage.setItem("users", JSON.stringify(users));
  showMessage("Account created ✔️", "success");

  usernameInput.value = "";
  passwordInput.value = "";
}

/* Events */
loginBtn.addEventListener("click", login);
signupBtn.addEventListener("click", signup);

passwordInput.addEventListener("keydown", e => {
  if (e.key === "Enter") login();
});
