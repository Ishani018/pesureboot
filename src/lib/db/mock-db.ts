// Mock database - Replace this with a real database later
// This uses localStorage for persistence, but can be easily swapped with a real DB

export interface User {
  id: string;
  username: string;
  password: string; // In real app, this should be hashed
  email: string;
  name: string;
}

// Initialize with default users if localStorage is empty
const DEFAULT_USERS: User[] = [
  {
    id: "1",
    username: "student",
    password: "password123", // In production, this should be hashed
    email: "student@pesu.edu",
    name: "John Doe",
  },
  {
    id: "2",
    username: "admin",
    password: "admin123",
    email: "admin@pesu.edu",
    name: "Admin User",
  },
];

const STORAGE_KEY = "pesu_lms_users";

// Initialize database
function initDB() {
  if (typeof window === "undefined") return;
  
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
  }
}

// Get all users
export function getUsers(): User[] {
  if (typeof window === "undefined") return DEFAULT_USERS;
  
  initDB();
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : DEFAULT_USERS;
}

// Find user by username
export function findUserByUsername(username: string): User | null {
  const users = getUsers();
  return users.find((u) => u.username === username) || null;
}

// Authenticate user
export function authenticateUser(
  username: string,
  password: string
): User | null {
  const user = findUserByUsername(username);
  if (user && user.password === password) {
    return user;
  }
  return null;
}

// Create new user (for registration)
export function createUser(userData: Omit<User, "id">): User {
  const users = getUsers();
  const newUser: User = {
    ...userData,
    id: Date.now().toString(),
  };
  users.push(newUser);
  
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }
  
  return newUser;
}

// Session management
const SESSION_KEY = "pesu_lms_session";

export function setSession(user: User) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession(): User | null {
  if (typeof window === "undefined") return null;
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

export function clearSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
}

