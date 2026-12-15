(() => {
  "use strict";

  const template = `
    <label class="category-search">
      <input id="categorySearch" type="text" placeholder="请输入分类">
      <button type="button"><span>搜索</span></button>
    </label>
    <div class="category-tree">
      <button class="tree-row is-selected" type="button"><img src="assets/icons/chevron-down-dark.svg" alt=""><span>商品分类</span></button>
      <button class="tree-row" type="button"><span>默认分类</span></button>
      <button class="tree-row is-child" type="button"><img src="assets/icons/chevron-right-fill.svg" alt=""><span>酒水饮料</span></button>
      <button class="tree-row is-child" type="button"><img src="assets/icons/chevron-right-fill.svg" alt=""><span>水杯</span></button>
      <button class="tree-row is-child" type="button"><img src="assets/icons/chevron-right-fill.svg" alt=""><span>电子</span></button>
      <button class="tree-row" type="button"><span>0606宋征杉图片分片</span></button>
    </div>
  `;

  class InventoryCategoryTree extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready === "true") return;
      this.dataset.ready = "true";
      this.classList.add("category-tree-host");
      this.innerHTML = template;
      this.bindEvents();
    }

    get searchValue() {
      return this.querySelector("#categorySearch")?.value.trim() || "";
    }

    set searchValue(value) {
      const input = this.querySelector("#categorySearch");
      if (input) input.value = value ?? "";
    }

    focusSearch() {
      this.querySelector("#categorySearch")?.focus();
    }

    bindEvents() {
      const input = this.querySelector("#categorySearch");
      const searchButton = this.querySelector(".category-search button");

      const emitSearch = () => {
        this.dispatchEvent(new CustomEvent("category-search", {
          detail: { value: this.searchValue },
          bubbles: true
        }));
      };

      searchButton?.addEventListener("click", emitSearch);
      input?.addEventListener("keydown", (event) => {
        if (event.key === "Enter") emitSearch();
      });

      this.querySelectorAll(".tree-row").forEach((row) => {
        row.addEventListener("click", () => {
          this.querySelectorAll(".tree-row").forEach((item) => item.classList.remove("is-selected"));
          row.classList.add("is-selected");
          this.dispatchEvent(new CustomEvent("category-select", {
            detail: {
              label: row.textContent.trim(),
              value: row.textContent.trim()
            },
            bubbles: true
          }));
        });
      });
    }
  }

  if (!customElements.get("inventory-category-tree")) {
    customElements.define("inventory-category-tree", InventoryCategoryTree);
  }
})();
