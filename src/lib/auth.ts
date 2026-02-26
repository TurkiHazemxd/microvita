// app/lib/auth.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

const AUTH_KEY = "auth:user";

export type AuthedUser = {
  email: string;
  name: string;
};

export const DEMO_ACCOUNT = {
  email: "test123@gmail.com",
  password: "test123",
  name: "Test User",
};

export async function signIn(email: string, password: string) {
  const ok =
    email.trim().toLowerCase() === DEMO_ACCOUNT.email.toLowerCase() &&
    password === DEMO_ACCOUNT.password;

  if (!ok)
    return { ok: false as const, message: "Email ou mot de passe incorrect." };

  const user: AuthedUser = {
    email: DEMO_ACCOUNT.email,
    name: DEMO_ACCOUNT.name,
  };
  await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(user));
  return { ok: true as const, user };
}

export async function signOut() {
  await AsyncStorage.removeItem(AUTH_KEY);
}

export async function getUser(): Promise<AuthedUser | null> {
  const raw = await AsyncStorage.getItem(AUTH_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthedUser;
  } catch {
    return null;
  }
}

export async function isSignedIn() {
  const u = await getUser();
  return !!u;
}
