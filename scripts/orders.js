"use strict";
const orderRoot = document.getElementById("orders-content");
const orderUser = getCurrentUser();
if (!orderUser) orderRoot.textContent = "Đăng nhập để xem đơn demo trên trình duyệt này.";
else {
  const data = readStoredJSON(API_CONFIG.ORDERS_KEY, []);
  const orders = Array.isArray(data) ? data.filter(order => order && order.owner === orderUser.email.toLowerCase() && Array.isArray(order.items)) : [];
  if (!orders.length) orderRoot.textContent = "Tài khoản này chưa có đơn demo.";
  orders.forEach(order => {
    const card = document.createElement("article"); card.className = "order-card";
    const title = document.createElement("h2"); title.textContent = order.id;
    const meta = document.createElement("p"); meta.className = "muted";
    meta.textContent = `${new Date(order.date).toLocaleString("vi-VN")} · Đơn demo đã lưu`;
    card.append(title,meta);
    order.items.forEach(item => {
      const text = document.createElement("p");
      text.textContent = `${item.title} × ${item.quantity} — ${formatMoney(item.priceCents * item.quantity)}`;
      card.append(text);
    });
    const total = document.createElement("strong"); total.textContent = `Tổng ${formatMoney(order.total)} · Phí giao ${formatMoney(order.shipping)}`;
    card.append(total); orderRoot.append(card);
  });
}
