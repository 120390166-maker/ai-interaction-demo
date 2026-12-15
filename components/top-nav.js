(() => {
  "use strict";

  const navItems = [
    "单据", "销售", "资金", "仓配", "库存", "采购",
    "CRM", "BI", "营销", "商品", "资料", "总账", "生态互联", "设置"
  ];

  const template = `
    <div class="topbar-inner">
      <img class="brand-logo" src="assets/icons/logo.svg" alt="大白才">
      <button class="mode-switch" type="button">
        <span>经典模式</span>
        <img src="assets/icons/chevron-down-fill-3.svg" alt="">
      </button>
      <nav class="main-nav" aria-label="主导航">
        ${navItems.map((item) => `<button class="${item === "仓配" ? "is-active" : ""}" type="button">${item}</button>`).join("")}
      </nav>
      <div class="topbar-actions">
        <div class="topbar-icon-group">
          <button class="topbar-icon" type="button" aria-label="导出">
            <img src="assets/icons/export.svg" alt="">
          </button>
          <button class="topbar-icon" type="button" aria-label="第三方 ERP">
            <img src="assets/icons/link.svg" alt="">
          </button>
          <button class="topbar-icon" id="messageEntry" type="button" aria-label="消息通知">
            <img src="assets/icons/message.svg" alt="">
            <span class="message-badge">12</span>
          </button>
        </div>
        <button class="user-button" type="button">
          <img src="assets/icons/user-avatar.svg" alt="">
          <span>赵超难</span>
          <img class="user-chevron" src="assets/icons/chevron-down-fill.svg" alt="">
        </button>
      </div>
    </div>
  `;

  class InventoryTopNav extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready === "true") return;
      this.dataset.ready = "true";
      this.classList.add("top-nav-host");
      this.innerHTML = template;
      this.bindEvents();
    }

    bindEvents() {
      this.querySelectorAll(".main-nav button").forEach((button) => {
        button.addEventListener("click", () => {
          this.querySelectorAll(".main-nav button").forEach((item) => item.classList.remove("is-active"));
          button.classList.add("is-active");
          this.dispatchEvent(new CustomEvent("nav-select", {
            detail: { label: button.textContent.trim() },
            bubbles: true
          }));
        });
      });

      this.querySelector(".mode-switch")?.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("mode-switch", { bubbles: true }));
      });

      this.querySelectorAll(".topbar-icon").forEach((button) => {
        button.addEventListener("click", () => {
          this.dispatchEvent(new CustomEvent("topbar-action", {
            detail: { label: button.getAttribute("aria-label") || "" },
            bubbles: true
          }));
        });
      });
    }
  }

  if (!customElements.get("inventory-top-nav")) {
    customElements.define("inventory-top-nav", InventoryTopNav);
  }
})();
