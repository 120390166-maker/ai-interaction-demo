(() => {
  "use strict";

  const template = `
    <div class="pagination">
      <span class="pagination-total">总 68 条，每页显示30条</span>
      <div class="pagination-controls">
        <button type="button" data-page-step="-1" aria-label="上一页"><img src="assets/icons/arrow-left-line.svg" alt=""></button>
        <button type="button" class="is-active" data-page="1">1</button>
        <button type="button" data-page-step="1" aria-label="下一页"><img src="assets/icons/arrow-right-line.svg" alt=""></button>
        <button class="page-size" type="button">30 条/页 <img src="assets/icons/arrow-down-outline.svg" alt=""></button>
        <span>跳至</span><input type="text" aria-label="跳转页码"><span>页</span>
      </div>
    </div>
  `;

  class InventoryPagination extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready === "true") return;
      this.dataset.ready = "true";
      this.innerHTML = template;
      this.page = 1;
      this.bindEvents();
    }

    get page() {
      return Number(this.dataset.page || 1);
    }

    set page(value) {
      const next = Math.max(1, Number(value) || 1);
      this.dataset.page = String(next);
      const pageButton = this.querySelector("[data-page]");
      if (pageButton) pageButton.textContent = String(next);
      this.querySelector('[data-page-step="-1"]')?.toggleAttribute("disabled", next <= 1);
    }

    bindEvents() {
      this.querySelectorAll("[data-page-step]").forEach((button) => {
        button.addEventListener("click", () => {
          this.page = this.page + Number(button.dataset.pageStep);
          this.dispatchEvent(new CustomEvent("page-change", {
            detail: { page: this.page },
            bubbles: true
          }));
        });
      });

      this.querySelector(".page-size")?.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("page-size-change", {
          detail: { size: 30 },
          bubbles: true
        }));
      });

      const input = this.querySelector("input");
      input?.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        const value = Number(input.value);
        if (!value) return;
        this.page = value;
        this.dispatchEvent(new CustomEvent("page-jump", {
          detail: { page: this.page },
          bubbles: true
        }));
      });
    }
  }

  if (!customElements.get("inventory-pagination")) {
    customElements.define("inventory-pagination", InventoryPagination);
  }
})();
