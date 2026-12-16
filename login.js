function showAuthForm(type) {
  const isLogin = type === "login";
  document.getElementById("loginForm").classList.toggle("hidden", !isLogin);
  document.getElementById("signupForm").classList.toggle("hidden", isLogin);
  document.getElementById("loginTabBtn").className = isLogin ? "btn" : "btn-light";
  document.getElementById("signupTabBtn").className = !isLogin ? "btn" : "btn-light";
}

function showNotice(msg) {
  const box = document.getElementById("authNotice");
  const text = document.getElementById("authNoticeText");
  if (box && text) {
    text.textContent = msg;
    box.classList.remove("hidden");
  }
}

function hideNotice() {
  const box = document.getElementById("authNotice");
  if (box) box.classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const pass = document.getElementById("regPass").value;
      const confirm = document.getElementById("regConfirm").value;

      if (pass !== confirm) {
        showNotice("Passwords do not match.");
        return;
      }

      localStorage.setItem("bookcornerUser", JSON.stringify({ name, email, pass }));
      showNotice(`Account created for ${name}! Now log in.`);
      showAuthForm("login");
      document.getElementById("loginUser").value = name;
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const enteredUser = document.getElementById("loginUser").value.trim();
      const enteredPass = document.getElementById("loginPass").value;
      const saved = JSON.parse(localStorage.getItem("bookcornerUser") || "null");

      if (saved) {
        const okUser =
          enteredUser.toLowerCase() === saved.name.toLowerCase() ||
          enteredUser.toLowerCase() === saved.email.toLowerCase();

        if (!okUser || enteredPass !== saved.pass) {
          showNotice("Invalid username/email or password.");
          return;
        }
      }

      showNotice(`Welcome back, ${enteredUser}! Redirecting...`);
      setTimeout(() => {
        window.location.href = "home.html";
      }, 700);
    });
  }
});