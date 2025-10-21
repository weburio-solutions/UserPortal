const API = {
  async getUsers() {
    const res = await fetch("../data/users-sample.json");
    return await res.json();
  },

  async registerUser(user) {
    console.log("Simulating register API call:", user);
    return { success: true };
  },

  async loginUser(email, password) {
    const users = await this.getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      localStorage.setItem("user", JSON.stringify(found));
      return { success: true, user: found };
    } else {
      throw new Error("Invalid credentials");
    }
  },

  logout() {
    localStorage.removeItem("user");
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem("user"));
  }
};
