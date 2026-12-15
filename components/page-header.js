(() => {
  "use strict";

  const template = `
    <div class="tabs-bar">
      <button class="tab" type="button">
        <img src="assets/icons/home.svg" alt="">
        <span>首页</span>
      </button>
      <button class="tab is-active" type="button">
        <span>商品库存查询</span>
        <img class="tab-close" src="assets/icons/close.svg" alt="">
      </button>
      <div class="tabs-actions">
        <button type="button" data-page-action="clear"><img src="assets/icons/clear.svg" alt=""><span>清空页签</span></button>
        <span class="tabs-divider" aria-hidden="true"></span>
        <button type="button" data-page-action="refresh"><img src="assets/icons/refresh.svg" alt=""><span>刷新</span></button>
      </div>
    </div>
    <div class="title-row">
      <div class="title-block">
        <h1>商品库存查询</h1>
      </div>
      <div class="title-actions">
        <button class="ai-entry ai-entry-expanded" id="aiEntryExpanded" type="button" aria-label="打开 AI 助手">
          <img class="ai-robot" src="assets/icons/robot-collapsed.svg" alt="">
          <span class="ai-entry-pill">
            <img class="ai-sparkle" src="assets/icons/sparkle.svg" alt="">
            <span class="ai-entry-text">我能帮你做数据分析</span>
          </span>
        </button>
        <button class="stock-checkbox" type="button" aria-pressed="true">
          <img src="assets/icons/checkbox-checked.svg" alt="">
          <span>仅显示有账面库存商品</span>
        </button>
        <button class="action-button" type="button" data-page-action="export"><span>导出</span></button>
      </div>
    </div>
  `;

  class InventoryPageHeader extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready === "true") return;
      this.dataset.ready = "true";
      this.innerHTML = template;
      this.bindEvents();
    }

    bindEvents() {
      this.querySelectorAll(".tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          this.querySelectorAll(".tab").forEach((item) => item.classList.remove("is-active"));
          tab.classList.add("is-active");
          this.dispatchEvent(new CustomEvent("tab-select", {
            detail: { label: tab.textContent.trim() },
            bubbles: true
          }));
        });
      });

      this.querySelectorAll("[data-page-action]").forEach((button) => {
        button.addEventListener("click", () => {
          this.dispatchEvent(new CustomEvent("page-action", {
            detail: { action: button.dataset.pageAction },
            bubbles: true
          }));
        });
      });

      const checkbox = this.querySelector(".stock-checkbox");
      checkbox?.addEventListener("click", () => {
        const checked = checkbox.getAttribute("aria-pressed") === "true";
        checkbox.setAttribute("aria-pressed", String(!checked));
        const icon = checkbox.querySelector("img");
        if (icon) icon.src = checked ? "assets/icons/checkbox-unchecked.svg" : "assets/icons/checkbox-checked.svg";
        this.dispatchEvent(new CustomEvent("stock-filter-change", {
          detail: { checked: !checked },
          bubbles: true
        }));
      });
    }
  }

  if (!customElements.get("inventory-page-header")) {
    customElements.define("inventory-page-header", InventoryPageHeader);
  }
})();
