import { slugify, capitalize, truncate } from "./utils";
import { getUser, listUsers, createUser } from "./api";
import { config } from "./config";

// TODO: Add proper error handling
async function main(): Promise<void> {
  console.log(`Starting ${config.appName} v${config.version}`);
  console.log(`Environment: ${config.environment}`);

  // Demo: utils
  const title = "Hello World From Claude Code";
  console.log(`Slug: ${slugify(title)}`);
  console.log(`Capitalized: ${capitalize(title)}`);
  console.log(`Truncated: ${truncate(title, 15)}`);

  // Demo: API
  const users = await listUsers();
  console.log(`\nUsers (${users.length}):`);
  users.forEach((u) => console.log(`  - ${u.name} (${u.email})`));

  // TODO: Add a command to create a new user
  // TODO: Add a command to search users by name
}

main().catch(console.error);
