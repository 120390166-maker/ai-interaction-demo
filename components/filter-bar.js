(() => {
  "use strict";

  const template = `
    <div class="filter-bar">
      <div class="filter-row filter-row-primary">
        <label class="filter-item filter-search">
          <span class="filter-label">搜索</span>
          <input id="productSearch" type="text" placeholder="商品名称/编号/条码">
        </label>
        <button class="filter-item filter-select" type="button" data-filter="warehouse">
          <span class="filter-label">仓库</span><span class="filter-value">默认仓</span><img src="assets/icons/arrow-down-outline.svg" alt="">
        </button>
        <button class="filter-settings" type="button" aria-label="筛选设置"><img src="assets/icons/settings-line.svg" alt=""></button>
        <button class="query-button" id="queryButton" type="button"><img src="assets/icons/search-outline.svg" alt=""><span>查询</span></button>
      </div>
      <div class="filter-row filter-row-secondary">
        <button class="filter-item filter-select" type="button" data-filter="status">
          <span class="filter-label">商品状态</span><span class="filter-value">已启用</span><img src="assets/icons/arrow-down-outline.svg" alt="">
        </button>
        <button class="filter-item filter-select" type="button" data-filter="owner">
          <span class="filter-label">货主</span><span class="filter-value">请选择（可多选）</span><img src="assets/icons/arrow-down-outline.svg" alt="">
        </button>
      </div>
    </div>
  `;

  class InventoryFilterBar extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready === "true") return;
      this.dataset.ready = "true";
      this.classList.add("filter-bar-host");
      this.innerHTML = template;
      this.bindEvents();
    }

    get searchValue() {
      return this.querySelector("#productSearch")?.value.trim() || "";
    }

    set searchValue(value) {
      const input = this.querySelector("#productSearch");
      if (input) input.value = value ?? "";
    }

    focusSearch() {
      this.querySelector("#productSearch")?.focus();
    }

    bindEvents() {
      this.querySelector(".query-button")?.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("filter-query", {
          detail: { search: this.searchValue },
          bubbles: true
        }));
      });

      this.querySelector(".filter-settings")?.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("filter-settings", {
          bubbles: true
        }));
      });

      this.querySelector("#productSearch")?.addEventListener("input", () => {
        this.dispatchEvent(new CustomEvent("filter-search", {
          detail: { search: this.searchValue },
          bubbles: true
        }));
      });

      this.querySelectorAll(".filter-select").forEach((button) => {
        button.addEventListener("click", () => {
          this.dispatchEvent(new CustomEvent("filter-select", {
            detail: {
              filter: button.dataset.filter,
              value: button.querySelector(".filter-value")?.textContent || ""
            },
            bubbles: true
          }));
        });
      });
    }
  }

  if (!customElements.get("inventory-filter-bar")) {
    customElements.define("inventory-filter-bar", InventoryFilterBar);
  }
})();
