"use strict";
const loginForm = document.querySelector('form');
loginForm.addEventListener('submit', event => {
  event.preventDefault(); const feedback = document.getElementById('auth-message');
  try {
    if (!loginForm.reportValidity()) return;
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    if (!validEmail(email)) throw new Error('Email chưa hợp lệ.');
    // Mật khẩu giữ đúng chuỗi đã đăng ký, không trim khi đăng nhập.
    const user = getDemoUsers().find(user => user.email.trim().toLowerCase() === email && user.password === password);
    if (!user) throw new Error('Email hoặc mật khẩu không đúng.');
    writeStoredJSON('currentUser', {username:user.username,email:user.email.trim().toLowerCase()});
    const next = new URLSearchParams(location.search).get('next');
    location.href = next === 'checkout.html' ? next : 'index.html';
  } catch (error) { feedback.textContent = error.message; }
});
