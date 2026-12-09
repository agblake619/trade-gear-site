document.addEventListener("DOMContentLoaded", () => {
  const links = window.AFFILIATE_CONFIG?.links ?? {};

  for (const button of document.querySelectorAll(".btn-amazon[data-product]")) {
    const key = button.dataset.product;
    const url = Object.prototype.hasOwnProperty.call(links, key) ? links[key] : "";

    if (typeof url !== "string" || !url.trim()) {
      button.hidden = true;
      console.warn("Missing affiliate link for product:", key);
      continue;
    }

    button.href = url;
    button.hidden = false;
  }
});
