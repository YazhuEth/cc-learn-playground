import { slugify, capitalize, truncate, isValidEmail, readingTime, unique } from "../src/utils";

describe("slugify", () => {
  it("converts text to lowercase slug", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("removes special characters", () => {
    expect(slugify("Hello, World!")).toBe("hello-world");
  });

  // This test exposes the bug: consecutive spaces create consecutive dashes
  it("handles consecutive spaces", () => {
    expect(slugify("hello   world")).toBe("hello-world");
  });
});

describe("capitalize", () => {
  it("capitalizes each word", () => {
    expect(capitalize("hello world")).toBe("Hello World");
  });

  // This test exposes the bug: crashes on empty string
  it("handles empty string", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("truncate", () => {
  it("returns original string if shorter than max", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("truncates with ellipsis", () => {
    expect(truncate("hello world", 8)).toBe("hello...");
  });

  // This test exposes the bug: maxLength < 3
  it("handles very short max length", () => {
    expect(truncate("hello world", 2)).toBe("..");
  });
});

describe("isValidEmail", () => {
  it("validates correct emails", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
    expect(isValidEmail("test.user@domain.org")).toBe(true);
  });

  it("rejects invalid emails", () => {
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("@missing-user.com")).toBe(false);
    expect(isValidEmail("no-domain@")).toBe(false);
  });
});

describe("readingTime", () => {
  it("calculates reading time in minutes", () => {
    const text = Array(400).fill("word").join(" "); // 400 words
    expect(readingTime(text)).toBe(2);
  });

  it("rounds up to nearest minute", () => {
    const text = Array(201).fill("word").join(" "); // 201 words
    expect(readingTime(text)).toBe(2);
  });
});

describe("unique", () => {
  it("removes duplicate primitives", () => {
    expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
  });

  it("works with strings", () => {
    expect(unique(["a", "b", "a", "c"])).toEqual(["a", "b", "c"]);
  });
});
