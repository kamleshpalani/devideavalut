const AUTH_KEY = "devidea_vault_auth";
const SESSION_KEY = "devidea_vault_session";

export interface AuthData {
  passwordHash: string;
  username: string;
}

// Simple hash function (for client-side only)
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const authManager = {
  // Check if user has set up authentication
  hasAuth: (): boolean => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(AUTH_KEY) !== null;
  },

  // Set up initial authentication
  setupAuth: async (username: string, password: string): Promise<void> => {
    const passwordHash = await hashPassword(password);
    const authData: AuthData = { username, passwordHash };
    localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
    authManager.createSession();
  },

  // Verify login credentials
  verifyLogin: async (username: string, password: string): Promise<boolean> => {
    const stored = localStorage.getItem(AUTH_KEY);
    if (!stored) return false;

    const authData: AuthData = JSON.parse(stored);
    const passwordHash = await hashPassword(password);

    if (
      authData.username === username &&
      authData.passwordHash === passwordHash
    ) {
      authManager.createSession();
      return true;
    }
    return false;
  },

  // Create session
  createSession: (): void => {
    const session = {
      timestamp: Date.now(),
      expires: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  },

  // Check if session is valid
  hasValidSession: (): boolean => {
    if (typeof window === "undefined") return false;

    const stored = localStorage.getItem(SESSION_KEY);
    if (!stored) return false;

    const session = JSON.parse(stored);
    return Date.now() < session.expires;
  },

  // Logout (clear session)
  logout: (): void => {
    localStorage.removeItem(SESSION_KEY);
  },

  // Get username
  getUsername: (): string | null => {
    if (typeof window === "undefined") return null;

    const stored = localStorage.getItem(AUTH_KEY);
    if (!stored) return null;

    const authData: AuthData = JSON.parse(stored);
    return authData.username;
  },

  // Change password
  changePassword: async (
    currentPassword: string,
    newPassword: string
  ): Promise<boolean> => {
    const stored = localStorage.getItem(AUTH_KEY);
    if (!stored) return false;

    const authData: AuthData = JSON.parse(stored);
    const currentHash = await hashPassword(currentPassword);

    if (authData.passwordHash === currentHash) {
      const newHash = await hashPassword(newPassword);
      authData.passwordHash = newHash;
      localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
      return true;
    }
    return false;
  },
};
