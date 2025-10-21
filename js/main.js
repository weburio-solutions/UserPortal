document.addEventListener("DOMContentLoaded", async () => {
  const loginBox = document.getElementById("login-box");
  const registerBox = document.getElementById("register-box");
  const profileSection = document.getElementById("profile-section");

  const currentUser = API.getCurrentUser();
  if (currentUser) showProfile(currentUser);

  document.getElementById("show-register").onclick = () => {
    loginBox.style.display = "none";
    registerBox.style.display = "block";
  };

  document.getElementById("show-login").onclick = () => {
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  };

  document.getElementById("btn-register").onclick = async () => {
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const pass = document.getElementById("reg-pass").value.trim();

    if (!name || !email || !pass) return alert("Fill all fields!");

    await API.registerUser({ name, email, password: pass });
    alert("Registration successful! Please login.");
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  };

  document.getElementById("btn-login").onclick = async () => {
    const email = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-pass").value.trim();

    try {
      const res = await API.loginUser(email, pass);
      if (res.success) showProfile(res.user);
    } catch (e) {
      alert("Invalid email or password!");
    }
  };

  document.getElementById("btn-logout").onclick = () => {
    API.logout();
    profileSection.style.display = "none";
    loginBox.style.display = "block";
  };

  function showProfile(user) {
    document.getElementById("user-name").textContent = user.name;
    document.getElementById("user-email").textContent = user.email;
    document.getElementById("auth-section").style.display = "none";
    profileSection.style.display = "block";
  }
});
