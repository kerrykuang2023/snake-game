const { describe, test, expect } = require("@jest/globals");

describe("Basic Tests", () => {
  test("should pass basic math test", () => {
    expect(2 + 2).toBe(4);
  });

  test("should handle string operations", () => {
    const str = "hello";
    expect(str.toUpperCase()).toBe("HELLO");
  });

  test("should work with arrays", () => {
    const arr = [1, 2, 3];
    expect(arr.length).toBe(3);
    expect(arr).toContain(2);
  });
});
