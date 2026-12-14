import crypto from "crypto";
import fs from "fs";
import path from "path";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  role: "homeowner" | "architect" | "contractor";
  avatarUrl?: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
}

export interface SanitizedUser {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  role: "homeowner" | "architect" | "contractor";
  avatarUrl?: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const SESSIONS_FILE = path.join(DATA_DIR, "sessions.json");

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2), "utf8");
  }
  if (!fs.existsSync(SESSIONS_FILE)) {
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify({}, null, 2), "utf8");
  }
}

// Cryptographic Password Hashing (PBKDF2 with SHA-512, 10,000 iterations)
export function hashPassword(password: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 10000, 64, "sha512")
    .toString("hex");
  return { salt, hash };
}

export function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const hash = crypto
    .pbkdf2Sync(password, salt, 10000, 64, "sha512")
    .toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(expectedHash, "hex"));
}

export function getAllUsers(): UserRecord[] {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    return JSON.parse(raw) as UserRecord[];
  } catch (err) {
    console.error("Failed to read users database:", err);
    return [];
  }
}

export function saveUsers(users: UserRecord[]) {
  ensureDataDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

export function getUserByEmail(email: string): UserRecord | null {
  const cleanEmail = email.trim().toLowerCase();
  const users = getAllUsers();
  return users.find((u) => u.email.toLowerCase() === cleanEmail) || null;
}

export function getUserById(id: string): UserRecord | null {
  const users = getAllUsers();
  return users.find((u) => u.id === id) || null;
}

export function sanitizeUser(user: UserRecord): SanitizedUser {
  const { passwordHash, salt, ...sanitized } = user;
  return sanitized;
}

export function createUser(data: {
  name: string;
  email: string;
  mobile?: string;
  password: string;
  role?: "homeowner" | "architect" | "contractor";
}): SanitizedUser {
  const users = getAllUsers();
  const cleanEmail = data.email.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    throw new Error("An account with this email address already exists.");
  }

  const { salt, hash } = hashPassword(data.password);

  const newUser: UserRecord = {
    id: `usr_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`,
    name: data.name.trim(),
    email: cleanEmail,
    mobile: data.mobile ? data.mobile.trim() : undefined,
    role: data.role || "homeowner",
    passwordHash: hash,
    salt,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  return sanitizeUser(newUser);
}

// Session Token Management
export function createSession(userId: string): string {
  ensureDataDir();
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days

  let sessions: Record<string, { userId: string; expiresAt: number }> = {};
  try {
    sessions = JSON.parse(fs.readFileSync(SESSIONS_FILE, "utf8"));
  } catch {}

  sessions[token] = { userId, expiresAt };
  fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions, null, 2), "utf8");

  return token;
}

export function getUserBySessionToken(token: string): SanitizedUser | null {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(SESSIONS_FILE, "utf8");
    const sessions = JSON.parse(raw);
    const session = sessions[token];

    if (!session) return null;
    if (session.expiresAt < Date.now()) {
      delete sessions[token];
      fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions, null, 2), "utf8");
      return null;
    }

    const user = getUserById(session.userId);
    return user ? sanitizeUser(user) : null;
  } catch {
    return null;
  }
}

export function deleteSession(token: string) {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(SESSIONS_FILE, "utf8");
    const sessions = JSON.parse(raw);
    if (sessions[token]) {
      delete sessions[token];
      fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions, null, 2), "utf8");
    }
  } catch {}
}

export function updateUserProfile(
  userId: string,
  updates: { name?: string; mobile?: string; avatarUrl?: string }
): SanitizedUser {
  const users = getAllUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) {
    throw new Error("User not found.");
  }

  if (updates.name && updates.name.trim().length >= 2) {
    users[index].name = updates.name.trim();
  }
  if (updates.mobile !== undefined) {
    users[index].mobile = updates.mobile.trim();
  }
  if (updates.avatarUrl !== undefined) {
    users[index].avatarUrl = updates.avatarUrl;
  }

  saveUsers(users);
  return sanitizeUser(users[index]);
}

export function changeUserPassword(
  userId: string,
  oldPass: string,
  newPass: string
): boolean {
  const users = getAllUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) {
    throw new Error("User not found.");
  }

  const isValid = verifyPassword(oldPass, users[index].salt, users[index].passwordHash);
  if (!isValid) {
    throw new Error("Current password is incorrect.");
  }

  if (!newPass || newPass.length < 6) {
    throw new Error("New password must be at least 6 characters.");
  }

  const { salt, hash } = hashPassword(newPass);
  users[index].salt = salt;
  users[index].passwordHash = hash;
  saveUsers(users);
  return true;
}

// Initialize seed demo accounts if empty
export function initSeedUsers() {
  const users = getAllUsers();
  if (users.length === 0) {
    createUser({
      name: "Mounika Reddy",
      email: "mounika@dreamhome.ai",
      mobile: "+91 98450 12345",
      password: "Password123!",
      role: "homeowner",
    });
    createUser({
      name: "Ar. Rahul Verma",
      email: "ar.rahul@studiodesign.in",
      mobile: "+91 99012 34567",
      password: "Password123!",
      role: "architect",
    });
  }
}

