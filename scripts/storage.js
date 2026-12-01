"use strict";

// Tiện ích nhỏ để dữ liệu JSON hỏng không làm trang bị dừng.
function readStoredJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
  catch { return fallback; }
}
function writeStoredJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { throw new Error("Không lưu được dữ liệu. Hãy kiểm tra quyền lưu trữ của trình duyệt."); }
}
function getCurrentUser() {
  const user = readStoredJSON("currentUser", null);
  return user && typeof user.username === "string" && typeof user.email === "string" ? user : null;
}
function getDemoUsers() {
  const users = readStoredJSON("users", []);
  return Array.isArray(users) ? users.filter(user => user && typeof user.email === "string" && typeof user.password === "string") : [];
}
function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }
