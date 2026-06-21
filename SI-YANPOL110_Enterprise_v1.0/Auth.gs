/** SI-YANPOL110 - Auth.gs */
function login(username, password) {
  try {
    var users = getAllData(SHEET.USERS);
    var user = users.find(function(u){
      return String(u.Username).trim() === String(username).trim() &&
             String(u.Password).trim() === String(password).trim() &&
             String(u.Aktif).toUpperCase() === "TRUE";
    });
    if (!user) return failed("Username atau password salah.");
    addLog(user.Username, "LOGIN", "Auth", "User berhasil login");
    return success({ username: user.Username, nama: user.Nama, role: user.Role }, "Login berhasil.");
  } catch (err) { return failed(err.message); }
}

function logout(username) {
  addLog(username, "LOGOUT", "Auth", "User logout");
  return success(null, "Logout berhasil.");
}
