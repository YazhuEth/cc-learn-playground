// Simulated API layer - no real HTTP calls, just in-memory data

export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user" | "guest";
  createdAt: Date;
}

// TODO: Move this to a database or external service
const users: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "admin", createdAt: new Date("2024-01-15") },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "user", createdAt: new Date("2024-03-22") },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "user", createdAt: new Date("2024-06-10") },
  { id: 4, name: "Diana Prince", email: "diana@example.com", role: "guest", createdAt: new Date("2024-09-01") },
];

let nextId = 5;

/** Get all users */
export async function listUsers(): Promise<User[]> {
  return [...users];
}

/** Get a user by ID */
export async function getUser(id: number): Promise<User | undefined> {
  return users.find((u) => u.id === id);
}

/** Create a new user */
export async function createUser(name: string, email: string, role: User["role"] = "user"): Promise<User> {
  // TODO: Validate email uniqueness
  // TODO: Validate name is not empty
  const user: User = {
    id: nextId++,
    name,
    email,
    role,
    createdAt: new Date(),
  };
  users.push(user);
  return user;
}

/** Delete a user by ID */
export async function deleteUser(id: number): Promise<boolean> {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}

/** Search users by name (case-insensitive) */
export async function searchUsers(query: string): Promise<User[]> {
  return users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()));
}
