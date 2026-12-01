"use strict";
const reviewContent = document.getElementById("reviews-content");
async function loadReviews() {
  reviewContent.textContent = "Đang tải đánh giá từ API...";
  try {
    const products = await fetchProducts();
    reviewContent.replaceChildren();
    products.slice(0, 6).forEach(product => {
      const section = document.createElement("section"); section.className = "order-card";
      const title = document.createElement("h2");
      const link = document.createElement("a"); link.href = `detail.html?id=${product.id}`; link.textContent = product.title;
      title.append(link); section.append(title);
      if (!product.reviews.length) section.append(document.createTextNode("Nguồn chưa có nhận xét."));
      product.reviews.slice(0, 3).forEach(review => {
        const text = document.createElement("p");
        text.textContent = `${review.reviewerName || "Khách"}: ${review.comment || ""}`;
        section.append(text);
      });
      reviewContent.append(section);
    });
    if (!products.length) reviewContent.textContent = "Chưa có sản phẩm để hiển thị đánh giá.";
  } catch (error) { showPageError(reviewContent, error, loadReviews); }
}
loadReviews();
