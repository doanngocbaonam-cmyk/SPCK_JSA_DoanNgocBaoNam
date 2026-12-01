# Theo luồng SportZone đang có

Mở cả thư mục bằng VS Code và chạy `index.html` bằng Live Server. Bản này dùng
HTML/CSS/JavaScript cơ bản, không cần cài framework hoặc chạy build.

## 1. Nguồn và danh sách

- `scripts/config.js`: URL DummyJSON, danh mục sports-accessories, đơn vị USD,
  key giỏ/đơn và phí giao demo.
- `scripts/api.js`: `fetchJSON` kiểm tra HTTP, `fetchProducts` lấy `data.products`,
  `fetchProductById` kiểm tra ID và trả một object chi tiết.
- `scripts/ui.js`: format tiền, ảnh dự phòng, card và thông báo lỗi.
- `scripts/products.js`: tìm/sắp xếp, dùng cho danh sách và trang ưu đãi.
- `scripts/home.js`: sản phẩm nổi bật cùng API.

## 2. Chi tiết và giỏ

Card dẫn tới `detail.html?id=ID`. `scripts/detail.js` đọc ID rồi gọi API,
render bằng template và `textContent`. Sản phẩm liên quan dùng cùng danh mục,
bỏ ID hiện tại. Khu vực liên quan có xử lý lỗi riêng.

`scripts/cart-store.js` lưu `[{ id, quantity }]` trong `sportzone-cart`.
Thêm lại cùng ID cộng số lượng, tính cả số đang có khi kiểm tra stock.
`scripts/cart.js` fetch lại tên/ảnh/giá/tồn kho, đổi số lượng hoặc xóa.
Giỏ trống hoặc thiếu stock không hiện nút sang checkout.

Giá tính bằng cents USD. Phí giao demo 500 cents ($5), miễn từ 10000 cents ($100).
Cả giỏ và checkout gọi `calculateCartTotals`, không có hai công thức riêng.

## 3. Validate và tài khoản

`scripts/storage.js` chứa hàm đọc/ghi JSON, đọc phiên và kiểm tra email.
`register.js` trim tên, chuẩn hóa email, chặn trùng và kiểm tra mật khẩu xác nhận.
`login.js` không trim mật khẩu, chỉ lưu username/email vào currentUser.
Các lỗi báo trong form để người dùng sửa, không xóa dữ liệu nhập khi lỗi.

HTML kiểm tra required/type/min/max/step; JS kiểm tra khoảng trắng, trùng email,
stock và quy tắc nghiệp vụ. Hai lớp kiểm tra bổ sung cho nhau.

## 4. Đơn demo

`checkout.html` + `scripts/checkout.js`:

1. Kiểm tra đăng nhập.
2. Kiểm tra tên/email/điện thoại/địa chỉ.
3. Lấy lại API và kiểm tra giỏ/stock.
4. Tính lại tổng bằng dữ liệu nguồn, không dùng chữ trong HTML.
5. Lưu đơn vào sportzone-orders.
6. Lưu thành công mới xóa giỏ và mở orders.html.

`orders.js` lọc đơn theo email phiên. Đây chỉ là minh họa localStorage,
không phải phân quyền backend. `review.html` lấy đánh giá mẫu từ API.

## 5. Thứ tự script

storage -> config -> api -> ui -> cart-store -> account -> script của trang.
Trang đăng nhập/đăng ký chỉ cần storage và file xử lý tương ứng.

## 6. Tự thử

- Tìm tên, sắp xếp và refresh link chi tiết.
- Thử ID sai, không tồn tại, mất mạng và nút thử lại.
- Thử số lượng lẻ/âm/0/vượt stock; tổng giỏ phải đúng.
- Thử email trùng khác hoa/thường, sai mật khẩu và xác nhận không khớp.
- Form checkout sai không tạo đơn/xóa giỏ, giỏ trống không xác nhận được.
- Đơn hợp lệ hiện trong Đơn của tôi sau refresh.

Chỉ dùng mật khẩu và địa chỉ giả. Tài khoản/giỏ/đơn chỉ nằm trong trình duyệt.
Các yêu cầu thực hành tiếp nằm trong `NOTE_REVIEW_CUA_THAY.txt`.
