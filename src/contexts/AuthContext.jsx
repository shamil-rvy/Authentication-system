import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  createUser,
  findUserByEmail,
  findUserByUsername,
  getUserById,
  updateUser,
} from "../services/authApi";

// Share the current user and account actions with all pages.
const AuthContext = createContext(null);
const safeUser = ({ password, ...user }) => user;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore the signed-in user after the page is refreshed.
  const fetchCurrentUser = useCallback(async () => {
    const id = localStorage.getItem("user.id") || sessionStorage.getItem("user.id");
    if (!id) {
      setUser(null);
      setIsLoading(false);
      return null;
    }

    setIsLoading(true);
    try {
      const found = safeUser(await getUserById(id));
      setUser(found);
      return found;
    } catch {
      localStorage.removeItem("user.id");
      sessionStorage.removeItem("user.id");
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  // Find the account and save the ID in the selected storage.
  const login = async ({ email, password, remember = true }) => {
    const found = await findUserByEmail(email.trim().toLowerCase());
    if (!found || found.password !== password) {
      throw Error("Email or password is incorrect.");
    }

    localStorage.removeItem("user.id");
    sessionStorage.removeItem("user.id");
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem("user.id", String(found.id));
    setUser(safeUser(found));
    return safeUser(found);
  };

  // Check whether another account already uses this username.
  const checkUsername = useCallback(
    async (username) => Boolean(await findUserByUsername(username.trim())),
    [],
  );

  // Create a new account and sign it in.
  const register = async (data) => {
    if (await checkUsername(data.username)) {
      throw Error("That username is already taken.");
    }
    if (await findUserByEmail(data.email.trim().toLowerCase())) {
      throw Error("An account with this email already exists.");
    }

    const created = await createUser({
      ...data,
      username: data.username.trim(),
      email: data.email.trim().toLowerCase(),
      fullName: data.fullName.trim(),
      avatar: "",
      emailVerified: false,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("user.id", String(created.id));
    setUser(safeUser(created));
    return safeUser(created);
  };

  // Simulate a reset link by changing the password in the local demo database.
  const resetPassword = async ({ email, password }) => {
    const found = await findUserByEmail(email.trim().toLowerCase());
    if (!found) {
      throw Error("No account was found for that email address.");
    }
    await updateUser(found.id, { password });
  };

  // Clear both kinds of saved session when the user signs out.
  const logout = () => {
    localStorage.removeItem("user.id");
    sessionStorage.removeItem("user.id");
    setUser(null);
  };

  // Save profile changes, such as a new picture or verification status.
  const saveProfile = async (changes) => {
    const updated = safeUser(await updateUser(user.id, changes));
    setUser(updated);
    return updated;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated: () => Boolean(user),
        fetchCurrentUser,
        checkUsername,
        resetPassword,
        saveProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
