(() => {
  const API = "http://localhost:5001";
  const TOKEN_KEY = "campusLifeToken";

  const style = document.createElement("style");
  style.textContent = `
    #cl-auth-button {
      position: fixed; top: auto; bottom: 24px; right: 24px; z-index: 9998;
      border: 1px solid #e4b86a; border-radius: 24px;
      background: #102a43; color: #fff; padding: 12px 20px;
      font: 600 14px Arial,sans-serif; cursor: pointer;
      box-shadow: 0 4px 14px #0002;
    }
    #cl-auth-overlay {
      display: none; position: fixed; inset: 0; z-index: 9999;
      background: #071827b8; align-items: center; justify-content: center;
      padding: 18px; font-family: Arial,sans-serif;
    }
    #cl-auth-overlay.cl-open { display: flex; }
    #cl-auth-panel {
      position: relative; width: 100%; max-width: 420px;
      background: #fffdf8; color: #37352f; border-radius: 18px;
      padding: 34px; box-sizing: border-box;
      box-shadow: 0 20px 70px #0005;
    }
    #cl-auth-panel h2 { color: #102a43; margin: 0 0 8px; font-size: 27px; }
    #cl-auth-panel p { color: #6c6a63; margin: 0 0 22px; line-height: 1.5; }
    #cl-auth-panel label { display: block; font-size: 13px; font-weight: 600; margin: 14px 0 6px; }
    #cl-auth-panel input {
      box-sizing: border-box; width: 100%; padding: 12px 13px;
      border: 1px solid #d9d8d0; border-radius: 8px;
      background: white; font-size: 15px; outline-color: #879879;
    }
    #cl-auth-submit {
      width: 100%; margin-top: 22px; padding: 13px;
      border: 0; border-radius: 9px; background: #102a43;
      color: white; font-size: 15px; font-weight: 700; cursor: pointer;
    }
    #cl-auth-submit:disabled { opacity: .6; cursor: wait; }
    #cl-auth-switch { text-align: center; margin-top: 18px; font-size: 14px; }
    #cl-auth-switch button {
      border: 0; background: none; color: #80602b;
      font-weight: 700; cursor: pointer; padding: 4px;
    }
    #cl-auth-close {
      position: absolute; right: 15px; top: 12px; border: 0;
      background: none; font-size: 25px; color: #777; cursor: pointer;
    }
    #cl-auth-message { min-height: 20px; margin-top: 12px; font-size: 13px; color: #a32d2d; }
    #cl-auth-message.cl-success { color: #28623b; }
    @media(max-width: 600px) {
      #cl-auth-button { bottom: 16px; right: 16px; padding: 10px 16px; }
      #cl-auth-panel { padding: 28px 22px; }
    }
  `;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.id = "cl-auth-button";
  button.type = "button";
  document.body.appendChild(button);

  const overlay = document.createElement("div");
  overlay.id = "cl-auth-overlay";
  overlay.innerHTML = `
    <section id="cl-auth-panel" role="dialog" aria-modal="true" aria-labelledby="cl-auth-title">
      <button id="cl-auth-close" type="button" aria-label="Close">&times;</button>
      <h2 id="cl-auth-title">Welcome to Campus Life</h2>
      <p id="cl-auth-description">Log in to access your Campus Life account.</p>
      <form id="cl-auth-form">
        <div id="cl-auth-name-wrap" hidden>
          <label for="cl-auth-name">Full name</label>
          <input id="cl-auth-name" autocomplete="name" maxlength="100">
        </div>
        <label for="cl-auth-email">Email address</label>
        <input id="cl-auth-email" type="email" autocomplete="email" required>
        <label for="cl-auth-password">Password</label>
        <input id="cl-auth-password" type="password" autocomplete="current-password" required>
        <div id="cl-auth-confirm-wrap" hidden>
          <label for="cl-auth-confirm">Confirm password</label>
          <input id="cl-auth-confirm" type="password" autocomplete="new-password">
        </div>
        <button id="cl-auth-submit" type="submit">Log In</button>
        <div id="cl-auth-message" role="status" aria-live="polite"></div>
      </form>
      <div id="cl-auth-switch">
        New to Campus Life?
        <button id="cl-auth-switch-button" type="button">Create an account</button>
      </div>
    </section>`;
  document.body.appendChild(overlay);

  const $ = (id) => document.getElementById(id);
  let mode = "login";

  function getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  function showMessage(message, success = false) {
    $("cl-auth-message").textContent = message;
    $("cl-auth-message").classList.toggle("cl-success", success);
  }

  function setMode(nextMode) {
    mode = nextMode;
    const signup = mode === "signup";
    $("cl-auth-title").textContent = signup ? "Create your account" : "Welcome to Campus Life";
    $("cl-auth-description").textContent = signup
      ? "Join Campus Life with your name, email, and password."
      : "Log in to access your Campus Life account.";
    $("cl-auth-name-wrap").hidden = !signup;
    $("cl-auth-confirm-wrap").hidden = !signup;
    $("cl-auth-name").required = signup;
    $("cl-auth-confirm").required = signup;
    $("cl-auth-password").autocomplete = signup ? "new-password" : "current-password";
    $("cl-auth-submit").textContent = signup ? "Create Account" : "Log In";
    $("cl-auth-switch").firstChild.textContent = signup
      ? "Already have an account? "
      : "New to Campus Life? ";
    $("cl-auth-switch-button").textContent = signup ? "Log in" : "Create an account";
    showMessage("");
  }

  function openModal(nextMode = "login") {
    setMode(nextMode);
    overlay.classList.add("cl-open");
    $("cl-auth-email").focus();
  }

  function closeModal() {
    overlay.classList.remove("cl-open");
    $("cl-auth-form").reset();
    showMessage("");
  }

  function updateButton(user) {
    if (user) {
      button.textContent = "Hi, " + user.name.split(" ")[0] + " · Log Out";
      button.title = "Log out of Campus Life";
      button.onclick = () => {
        localStorage.removeItem(TOKEN_KEY);
        updateButton(null);
        closeModal();
      };
    } else {
      button.textContent = "Log In / Sign Up";
      button.title = "Log in or create a Campus Life account";
      button.onclick = () => openModal("login");
    }
  }

  $("cl-auth-close").addEventListener("click", closeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
  $("cl-auth-switch-button").addEventListener("click", () => {
    setMode(mode === "login" ? "signup" : "login");
  });

  $("cl-auth-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const submit = $("cl-auth-submit");
    const name = $("cl-auth-name").value.trim();
    const email = $("cl-auth-email").value.trim();
    const password = $("cl-auth-password").value;
    const confirm = $("cl-auth-confirm").value;

    if (mode === "signup" && password !== confirm) {
      return showMessage("Your passwords do not match.");
    }
    if (mode === "signup" && password.length < 8) {
      return showMessage("Use at least 8 characters for your password.");
    }

    submit.disabled = true;
    submit.textContent = "Please wait...";
    showMessage("");

    try {
      const response = await fetch(API + "/auth/" + mode, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "signup" ? { name, email, password } : { email, password }
        )
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong.");

      localStorage.setItem(TOKEN_KEY, data.token);
      updateButton(data.user);
      showMessage(data.message || "Success!", true);
      setTimeout(closeModal, 900);
    } catch (error) {
      showMessage(error.message || "Unable to connect to Campus Life.");
    } finally {
      submit.disabled = false;
      submit.textContent = mode === "signup" ? "Create Account" : "Log In";
    }
  });

  async function restoreSession() {
    const token = getToken();
    if (!token) return updateButton(null);

    try {
      const response = await fetch(API + "/auth/me", {
        headers: { Authorization: "Bearer " + token }
      });
      if (!response.ok) throw new Error("Session expired");
      const data = await response.json();
      updateButton(data.user);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      updateButton(null);
    }
  }

  updateButton(null);
  restoreSession();
})();
