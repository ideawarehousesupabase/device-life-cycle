import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebase";

const USERS = "users";
const SESSION_KEY = "dlt_session";

export type SessionUser = { id: string; name: string; email: string };

export async function signupUser(name: string, email: string, password: string) {
  const q = query(collection(db, USERS), where("email", "==", email));
  const existing = await getDocs(q);
  if (!existing.empty) throw new Error("Email already registered");
  await addDoc(collection(db, USERS), { name, email, password });
}

export async function loginUser(email: string, password: string): Promise<SessionUser> {
  const q = query(collection(db, USERS), where("email", "==", email));
  const snap = await getDocs(q);
  const match = snap.docs.find((d) => d.data().password === password);
  if (!match) throw new Error("Invalid credentials");
  const data = match.data() as { name: string; email: string };
  const user: SessionUser = { id: match.id, name: data.name, email: data.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function updateSession(patch: Partial<SessionUser>) {
  const current = getSession();
  if (!current) return;
  const updated = { ...current, ...patch };
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
}
