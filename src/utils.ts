/**
 * Convert a string to a URL-friendly slug.
 * BUG: Doesn't handle consecutive spaces correctly
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

/**
 * Capitalize the first letter of each word.
 * BUG: Crashes on empty string
 */
export function capitalize(text: string): string {
  return text
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/**
 * Truncate a string to a max length, adding "..." if truncated.
 * BUG: Doesn't handle the case where maxLength < 3
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

/**
 * Check if a string is a valid email address.
 * TODO: This regex is too simple, improve it
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Calculate the reading time for a text (in minutes).
 */
export function readingTime(text: string): number {
  const wordsPerMinute = 200;
  const words = text.split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

/**
 * Remove duplicate values from an array.
 * BUG: Doesn't work with objects, only primitives
 */
export function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

/**
 * Deep clone an object.
 * TODO: This is a naive implementation, doesn't handle Date, RegExp, etc.
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
