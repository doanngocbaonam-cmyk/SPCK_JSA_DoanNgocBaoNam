"use strict";

const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");
const placeOrder = document.getElementById("place-order");
let submitting = false;
const orderId = `SZ-${Date.now()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;

function checkCartLines(lines) {
  if (!lines.length) throw new Error("Giỏ đang trống. Hãy chọn sản phẩm trước.");
  if (lines.some(line => !line.product || line.quantity > line.product.stock)) throw new Error("Có sản phẩm không còn hoặc vượt tồn kho mẫu. Hãy quay lại giỏ để cập nhật.");
}

async function loadCheckout() {
  placeOrder.disabled = true;
  const user = getCurrentUser();
  if (!user) {
    checkoutMessage.textContent = "Đăng nhập để xác nhận đơn demo.";
    document.getElementById("checkout-login").hidden = false;
    return;
  }
  document.getElementById("customer-name").value = user.username;
  document.getElementById("customer-email").value = user.email;
  checkoutMessage.textContent = "Đang kiểm tra sản phẩm từ API...";
  try {
    const lines = await fetchCartLines();
    checkCartLines(lines);
    const summary = document.getElementById("checkout-items");
    summary.replaceChildren();
    lines.forEach(line => {
      const text = document.createElement("p");
      text.textContent = `${line.product.title} × ${line.quantity}: ${formatMoney(line.product.priceCents * line.quantity)}`;
      summary.append(text);
    });
    const totals = calculateCartTotals(lines);
    document.getElementById("checkout-shipping").textContent = formatMoney(totals.shipping);
    document.getElementById("checkout-total").textContent = formatMoney(totals.total);
    placeOrder.disabled = false; checkoutMessage.textContent = "";
  } catch (error) { checkoutMessage.textContent = error.message; }
}

checkoutForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (submitting) return;
  try {
    if (!checkoutForm.reportValidity()) return;
    const user = getCurrentUser();
    if (!user) throw new Error("Phiên đăng nhập không còn. Hãy đăng nhập lại.");
    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim().toLowerCase();
    const phone = document.getElementById("customer-phone").value.trim().replace(/[\s.-]/g, "");
    const address = document.getElementById("customer-address").value.trim();
    if (name.length < 2 || name.length > 60) throw new Error("Họ tên cần từ 2 đến 60 ký tự.");
    if (!validEmail(email)) throw new Error("Email nhận đơn chưa hợp lệ.");
    if (!/^(0\d{9}|\+84\d{9})$/.test(phone)) throw new Error("Điện thoại cần 10 số bắt đầu bằng 0 hoặc dạng +84.");
    if (address.length < 10 || address.length > 200) throw new Error("Địa chỉ cần từ 10 đến 200 ký tự.");
    submitting = true; placeOrder.disabled = true;
    // Lấy lại giá/stock trước khi xác nhận; không dùng tổng tiền từ HTML/storage.
    const lines = await fetchCartLines();
    checkCartLines(lines);
    const saved = readStoredJSON(API_CONFIG.ORDERS_KEY, []);
    const orders = Array.isArray(saved) ? saved : [];
    if (!orders.some(order => order.id === orderId)) {
      orders.unshift({ id: orderId, owner: user.email.toLowerCase(), date: new Date().toISOString(),
        recipient: { name, email, phone, address },
        items: lines.map(line => ({ id:line.id, title:line.product.title, priceCents:line.product.priceCents, quantity:line.quantity })),
        ...calculateCartTotals(lines) });
      writeStoredJSON(API_CONFIG.ORDERS_KEY, orders);
    }
    // Chỉ xóa giỏ sau khi lưu đơn thành công. Không xóa nếu form/API lỗi.
    try { saveCart([]); }
    catch { checkoutMessage.textContent = "Đơn demo đã lưu nhưng chưa xóa được giỏ. Xem Đơn của tôi trước khi tạo đơn mới."; return; }
    location.href = "orders.html";
  } catch (error) { checkoutMessage.textContent = error.message; placeOrder.disabled = false; }
  finally { submitting = false; }
});
document.getElementById("retry-checkout").addEventListener("click", loadCheckout);
loadCheckout();
