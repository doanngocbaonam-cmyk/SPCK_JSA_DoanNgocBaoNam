"use strict";
const registerForm = document.getElementById('registerForm');
registerForm.addEventListener('submit', event => {
  event.preventDefault(); const feedback = document.getElementById('auth-message');
  try {
    if (!registerForm.reportValidity()) return;
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    if (username.length < 2 || username.length > 60) throw new Error('Họ tên cần từ 2 đến 60 ký tự.');
    if (!validEmail(email)) throw new Error('Email chưa hợp lệ.');
    if (password.length < 8 || password.length > 72 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) throw new Error('Mật khẩu cần 8–72 ký tự, có chữ hoa, chữ thường và số.');
    if (password !== confirm) throw new Error('Mật khẩu xác nhận chưa khớp.');
    const users = getDemoUsers();
    if (users.some(user => user.email.trim().toLowerCase() === email)) throw new Error('Email đã được đăng ký.');
    users.push({username,email,password}); writeStoredJSON('users',users);
    feedback.className = 'auth-message success';
    feedback.textContent = 'Đã tạo tài khoản demo. Bấm Đăng nhập để tiếp tục.';
    registerForm.reset();
  } catch (error) { feedback.className = 'auth-message'; feedback.textContent = error.message; }
});
