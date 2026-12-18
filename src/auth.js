// Demo admin sign-in.
// There is no backend, so this is NOT real security: the login and password
// are shown on the login page on purpose, so anyone can try the admin panel.
// With a real backend this would be a request to the server and a token.

export const DEMO_ADMIN = { username: "admin", password: "plaxer" };

const KEY = "plaxer.admin";

export const isAdmin = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

export const signIn = (username, password) => {
  const ok = username.trim().toLowerCase() === DEMO_ADMIN.username && password === DEMO_ADMIN.password;
  if (ok) {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // storage is blocked: the session just won't be remembered
    }
  }
  return ok;
};

export const signOut = () => {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // nothing to clean up
  }
};
