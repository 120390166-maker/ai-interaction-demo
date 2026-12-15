(() => {
  "use strict";

  const products = [
    { name: "炫迈无糖口香糖", spec: "瓶", unit: "瓶", owner: "货主A", reserved: 12, total: 307, frozen: "-", available: 295, incoming: 20, aux1: "1箱5盒7瓶", aux2: "15.3盒", aux3: "1.53箱" },
    { name: "测上架", spec: "个", unit: "个", owner: "货主B", reserved: 337, total: 2723, frozen: 50, available: 2336, incoming: "-", aux1: "27件2包3个", aux2: "27.2件", aux3: "27.2包" },
    { name: "半个苹果手机", spec: "个", unit: "个", owner: "货主A", reserved: 1, total: 1, frozen: "-", available: 0, incoming: "-", aux1: "1个", aux2: "-", aux3: "-" },
    { name: "梅拉塔奶茶（咸味）", spec: "20克", unit: "袋", owner: "货主B", reserved: 16, total: 407.5, frozen: "-", available: 391.5, incoming: 31, aux1: "40盒7.5袋", aux2: "-", aux3: "-" },
    { name: "梅拉塔奶茶（咸味）", spec: "230克", unit: "袋", owner: "货主B", reserved: "-", total: 1, frozen: "-", available: 1, incoming: "-", aux1: "1袋", aux2: "-", aux3: "-" },
    { name: "炫迈无糖粒口香糖水蜜西..", spec: "56克(...", unit: "个", owner: "货主C", reserved: 17, total: 1071, frozen: "-", available: 1054, incoming: 23, aux1: "5箱3盒1组1个", aux2: "53.5盒", aux3: "-" },
    { name: "绿箭.脆皮软心.薄荷糖.草莓..", spec: "80g/瓶", unit: "个", owner: "货主C", reserved: 25, total: 627, frozen: 10, available: 592, incoming: 32, aux1: "31盒1组3个", aux2: "31.3盒", aux3: "-" },
    { name: "植护亲肤纸面巾", spec: "155mm*...", unit: "包", owner: "货主A", reserved: 181, total: 809, frozen: "-", available: 628, incoming: 11, aux1: "13箱29包", aux2: "-", aux3: "-" }
  ];

  const messages = [
    {
      name: "小白",
      description: "快速实施助理",
      title: "你好，我是 AI 助手小白！",
      chatTitle: "你好，我是AI助手小白！",
      subtitle: "快速实施助理·AI 数据导入",
      body: "商品、客户、供应商、仓库、期初，我帮你整理好并导入系统，开单即可用。把资料发我，剩下的交给我！",
      replyTitle: "小白已收到你的导入需求",
      replyBody: (text) => `已收到你的导入需求“${text}”，把商品、客户、供应商、仓库或期初资料发我，我帮你整理并导入系统。`
    },
    {
      name: "小言",
      description: "商城运营官",
      subtitle: "商城运营官・AI 运营助手",
      body: "商城装修、商品上架、活动推广，我来帮你把运营做起来。今天想优化什么？",
      replyTitle: "小言已收到你的运营需求",
      replyBody: (text) => `已收到你的运营需求“${text}”，我会继续帮你完善商城运营方案。`
    },
    {
      name: "小万",
      description: "软件万事通",
      subtitle: "软件万事通·AI 操作助手",
      body: "功能在哪、怎么用，我来帮你指路，省时省心更省力。不会操作别绕弯，直接问我！",
      replyTitle: "小万已收到你的问题",
      replyBody: (text) => `已收到你的消息“${text}”，我会继续帮你处理软件操作问题。`
    },
    {
      name: "小圆",
      description: "客户运营专员",
      subtitle: "客户运营专员・AI 客户助手",
      body: "客户跟进、会员维护、回访提醒，我来帮你把客户服务好。今天想跟进哪些客户？",
      replyTitle: "小圆已收到你的客户需求",
      replyBody: (text) => `已收到你的客户运营需求“${text}”，我会继续帮你跟进客户与会员。`
    },
    {
      name: "小维",
      description: "进销存大总管",
      subtitle: "进销存大总管・AI 库存助手",
      body: "采购、销售、库存、往来，我来帮你把进销存管清楚。今天想查什么数据？",
      replyTitle: "小维已收到你的进销存问题",
      replyBody: (text) => `已收到你的进销存问题“${text}”，我会继续帮你核对库存和业务数据。`
    }
  ];

  const historyItems = [
    "新对话",
    "查询以下本月业务员的销售统计",
    "查询近3个月的商品销售额部分",
    "适配页面边缘",
    "查询库存"
  ];

  const permissionItems = [
    { title: "每次都问", description: "查数据直接做，只要会改数据，每一步都先问你", height: 60 },
    { title: "自动", description: "一般的事直接做，有风险的（下订单、改价、对外发送、删除）先问你", height: 80 },
    { title: "先出计划", description: "先只查不改，列出打算做的每一步，你同意后按计划做完", height: 80 },
    { title: "全部放行", description: "不再问你，全部直接做，事后都能在记录里查到（仅管理员可选）", height: 80 }
  ];

  const state = {
    panel: null,
    aiMode: "welcome",
    role: messages[2],
    message: "",
    permission: "自动",
    linked: false,
    historyOpen: false,
    permissionOpen: false
  };

  const appStage = document.getElementById("appStage");
  const messagePanel = document.getElementById("messagePanel");
  const aiPanel = document.getElementById("aiPanel");
  const aiWelcome = document.getElementById("aiWelcome");
  const aiChat = document.getElementById("aiChat");
  const aiInput = document.getElementById("aiInput");
  const sendButton = document.getElementById("sendButton");
  const compactEntry = document.getElementById("aiEntryCompact");
  const userMessage = document.getElementById("userMessage");
  const chatThread = document.getElementById("chatThread");
  const conversationTitle = document.getElementById("conversationTitle");
  const welcomeTitle = document.getElementById("welcomeTitle");
  const welcomeSubtitle = document.getElementById("welcomeSubtitle");
  const welcomeBody = document.getElementById("welcomeBody");
  const assistantTitle = document.getElementById("assistantTitle");
  const assistantBody = document.getElementById("assistantBody");
  const aiPopover = document.getElementById("aiPopover");
  const tableBody = document.getElementById("tableBody");
  const filterBar = document.getElementById("productFilterBar");
  let compactDrag = null;
  let suppressCompactClick = false;

  function updateTableSpacer() {
    const scroll = document.querySelector(".table-scroll");
    const table = document.querySelector(".data-table");
    const spacer = document.querySelector(".table-spacer td");
    if (!scroll || !table || !spacer) return;
    spacer.style.height = "0px";
    const baseHeight = table.offsetHeight;
    const targetHeight = Math.max(0, scroll.clientHeight - baseHeight);
    spacer.style.height = `${targetHeight}px`;
  }

  function positionPermissionPopover() {
    const popover = aiPopover.querySelector(".permission-popover");
    const button = document.getElementById("permissionButton");
    if (!popover || !button) return;
    const panelRect = aiPanel.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const popoverWidth = popover.offsetWidth;
    const popoverHeight = popover.offsetHeight;
    const left = Math.max(8, Math.min(buttonRect.left - panelRect.left - 250, panelRect.width - popoverWidth - 8));
    const top = Math.max(8, Math.min(buttonRect.top - panelRect.top - popoverHeight - 8, panelRect.height - popoverHeight - 8));
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
    popover.style.bottom = "auto";
  }

  function clampCompactEntry() {
    if (!compactEntry || !compactEntry.style.left) return;
    const maxLeft = Math.max(0, appStage.clientWidth - compactEntry.offsetWidth);
    const maxTop = Math.max(0, appStage.clientHeight - compactEntry.offsetHeight);
    const left = Math.min(Math.max(0, parseFloat(compactEntry.style.left) || 0), maxLeft);
    const top = Math.min(Math.max(0, parseFloat(compactEntry.style.top) || 0), maxTop);
    compactEntry.style.left = `${left}px`;
    compactEntry.style.top = `${top}px`;
  }

  function startCompactDrag(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rect = compactEntry.getBoundingClientRect();
    const stageRect = appStage.getBoundingClientRect();
    compactDrag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: rect.left - stageRect.left,
      startTop: rect.top - stageRect.top,
      moved: false
    };
    compactEntry.setPointerCapture?.(event.pointerId);
  }

  function moveCompactDrag(event) {
    if (!compactDrag || event.pointerId !== compactDrag.id) return;
    const dx = event.clientX - compactDrag.startX;
    const dy = event.clientY - compactDrag.startY;
    if (!compactDrag.moved && Math.hypot(dx, dy) < 5) return;
    compactDrag.moved = true;
    compactEntry.classList.add("is-dragging");
    const maxLeft = Math.max(0, appStage.clientWidth - compactEntry.offsetWidth);
    const maxTop = Math.max(0, appStage.clientHeight - compactEntry.offsetHeight);
    const left = Math.min(Math.max(0, compactDrag.startLeft + dx), maxLeft);
    const top = Math.min(Math.max(0, compactDrag.startTop + dy), maxTop);
    compactEntry.style.left = `${left}px`;
    compactEntry.style.top = `${top}px`;
    compactEntry.style.right = "auto";
    event.preventDefault();
  }

  function endCompactDrag(event) {
    if (!compactDrag || event.pointerId !== compactDrag.id) return;
    if (compactDrag.moved) {
      suppressCompactClick = true;
      setTimeout(() => {
        suppressCompactClick = false;
      }, 0);
    }
    compactEntry.classList.remove("is-dragging");
    compactEntry.releasePointerCapture?.(event.pointerId);
    compactDrag = null;
  }

  function handleResize() {
    requestAnimationFrame(() => {
      updateTableSpacer();
      positionPermissionPopover();
      clampCompactEntry();
    });
  }

  function showToast() {}

  function renderTable() {
    const keyword = filterBar?.searchValue || "";
    const rows = products
      .map((product, index) => ({ ...product, index }))
      .filter((product) => !keyword || product.name.includes(keyword));

    tableBody.innerHTML = rows.map((product) => {
      return `
        <tr data-row="${product.index}">
          <td class="cell-center">${product.index + 1}</td>
          <td class="cell-center">
            <img src="assets/icons/checkbox-unchecked.svg" alt="">
          </td>
          <td class="cell-center"><img src="assets/icons/more-horizontal.svg" alt=""></td>
          <td class="cell-center"><img src="assets/images/table-product-placeholder.png" alt=""></td>
          <td><div class="product-cell"><span>${product.name}</span></div></td>
          <td>${product.spec}</td>
          <td>${product.unit}</td>
          <td><span class="owner-tag">${product.owner}</span></td>
          <td>${product.reserved}</td>
          <td>${product.total}</td>
          <td>${product.frozen}</td>
          <td>${product.available}</td>
          <td>${product.incoming}</td>
          <td>${product.aux1}</td>
          <td>${product.aux2}</td>
          <td>${product.aux3}</td>
          <td></td>
        </tr>
      `;
    }).join("");
    requestAnimationFrame(updateTableSpacer);
  }

  function renderMessages() {
    document.getElementById("messageList").innerHTML = messages.map((message, index) => `
      <button class="message-item" type="button" data-message="${index}">
        <span class="message-avatar"><img src="assets/images/message-avatar.png" alt=""></span>
        <span class="message-copy"><strong>${message.name}</strong><span>${message.description}</span></span>
        <img src="assets/icons/delete.svg" alt="">
      </button>
    `).join("");
  }

  function openPanel(panel) {
    state.panel = panel;
    state.historyOpen = false;
    state.permissionOpen = false;
    aiPopover.className = "ai-popover-layer";
    aiPopover.innerHTML = "";
    appStage.classList.add("panel-open");
    messagePanel.classList.toggle("is-open", panel === "message");
    aiPanel.classList.toggle("is-open", panel === "ai");
    messagePanel.setAttribute("aria-hidden", String(panel !== "message"));
    aiPanel.setAttribute("aria-hidden", String(panel !== "ai"));
    requestAnimationFrame(handleResize);
  }

  function closePanel() {
    state.panel = null;
    state.historyOpen = false;
    state.permissionOpen = false;
    aiPopover.className = "ai-popover-layer";
    aiPopover.innerHTML = "";
    appStage.classList.remove("panel-open");
    messagePanel.classList.remove("is-open");
    aiPanel.classList.remove("is-open");
    messagePanel.setAttribute("aria-hidden", "true");
    aiPanel.setAttribute("aria-hidden", "true");
    requestAnimationFrame(handleResize);
  }

  function setAiMode(mode) {
    state.aiMode = mode;
    aiWelcome.classList.toggle("is-hidden", mode !== "welcome");
    aiChat.classList.toggle("is-hidden", mode !== "chat");
  }

  function renderRole(role) {
    state.role = role;
    const title = role.title || (role.name === "小万" ? "你好，我是 AI 助手小万！" : `你好，我是${role.name}！`);
    const chatTitle = role.chatTitle || role.title || (role.name === "小万" ? "你好，我是AI助手小万！" : title);
    welcomeTitle.textContent = title;
    welcomeSubtitle.textContent = role.subtitle;
    welcomeBody.textContent = role.body;
    assistantTitle.textContent = chatTitle;
    assistantBody.textContent = role.body;
    conversationTitle.textContent = role.name;
  }

  function openAi(mode = "welcome", role = state.role) {
    renderRole(role);
    if (mode === "welcome") {
      chatThread.innerHTML = "";
      userMessage.textContent = "你好！";
    }
    setAiMode(mode);
    conversationTitle.textContent = role.name;
    openPanel("ai");
  }

  function closePopover() {
    state.historyOpen = false;
    state.permissionOpen = false;
    renderAiPopover();
  }

  function renderAiPopover() {
    aiPopover.className = "ai-popover-layer";
    let html = "";
    if (state.historyOpen) {
      const currentConversation = conversationTitle.textContent.trim();
      html += `<div class="ai-popover history-popover">${historyItems.map((item, index) => `
        <button class="popover-item history-item" type="button" data-history="${item}">
          <span>${item}</span>
          ${item === currentConversation ? '<img src="assets/icons/check.svg" alt="">' : ""}
          ${index === 1 ? '<span class="history-actions"><img src="assets/icons/edit.svg" alt=""><img src="assets/icons/delete.svg" alt=""></span>' : ""}
        </button>
      `).join("")}</div>`;
    }
    if (state.permissionOpen) {
      html += `<div class="ai-popover permission-popover">${permissionItems.map((item) => `
        <button class="popover-item permission-item ${item.title === state.permission ? "is-selected" : ""}" type="button" data-permission="${item.title}" style="min-height:${item.height}px">
          <span><strong>${item.title}</strong><span>${item.description}</span></span>
          ${item.title === state.permission ? '<img src="assets/icons/check-blue.svg" alt="">' : ""}
        </button>
      `).join("")}</div>`;
    }
    aiPopover.innerHTML = html;
    requestAnimationFrame(positionPermissionPopover);
  }

  function toggleHistory() {
    state.historyOpen = !state.historyOpen;
    renderAiPopover();
  }

  function updateLinkIcon(linked) {
    const icon = document.getElementById("linkIcon");
    if (icon) icon.src = linked ? "assets/icons/close-dark.svg" : "assets/icons/plus-line.svg";
  }

  function togglePermission() {
    state.permissionOpen = !state.permissionOpen;
    if (state.historyOpen && state.permissionOpen && !state.linked) {
      state.linked = true;
      document.getElementById("linkButton").classList.add("is-linked");
      document.getElementById("linkText").textContent = "商品库存查询";
      updateLinkIcon(true);
    }
    renderAiPopover();
  }

  function newConversation() {
    state.message = "";
    state.linked = false;
    state.permission = "自动";
    aiInput.value = "";
    chatThread.innerHTML = "";
    userMessage.textContent = "你好！";
    renderRole(state.role);
    document.getElementById("permissionText").textContent = "自动";
    document.getElementById("linkText").textContent = "关联当前页";
    document.getElementById("linkButton").classList.remove("is-linked");
    updateLinkIcon(false);
    updateSendState();
    closePopover();
    setAiMode("welcome");
    aiInput.focus();
  }

  function appendChatExchange(text) {
    const exchange = document.createElement("div");
    exchange.className = "thread-exchange";

    const user = document.createElement("div");
    user.className = "thread-user";
    user.textContent = text;

    const assistant = document.createElement("div");
    assistant.className = "thread-response";
    assistant.innerHTML = `
      <div class="response-status"><span>已完成 1 步 · 用时 1s</span><img src="assets/icons/arrow-right-line.svg" alt=""></div>
      <div class="response-divider"></div>
      <h4 class="response-title"></h4>
      <p class="response-body"></p>
      <div class="response-footer">
        <button class="response-copy" type="button"><img src="assets/icons/copy.svg" alt=""><span>复制</span></button>
        <span class="response-date">2026-12-03 23:43</span>
      </div>
    `;
    assistant.querySelector(".response-title").textContent = state.role.replyTitle;
    assistant.querySelector(".response-body").textContent = state.role.replyBody(text);
    assistant.querySelector(".response-copy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(assistant.querySelector(".response-body").textContent);
        showToast("已复制 AI 回答");
      } catch (error) {
        showToast("复制失败，请手动选择文本");
      }
    });

    exchange.append(user, assistant);
    chatThread.append(exchange);
    requestAnimationFrame(() => {
      aiChat.scrollTop = aiChat.scrollHeight;
    });
  }

  function sendMessage() {
    const text = aiInput.value.trim();
    if (!text) {
      showToast("请先输入要发送给 AI 助手的内容");
      aiInput.focus();
      return;
    }
    const isFirstExchange = state.aiMode !== "chat";
    state.message = text;
    state.linked = true;
    if (isFirstExchange) {
      userMessage.textContent = text;
      aiChat.scrollTop = 0;
    } else {
      appendChatExchange(text);
    }
    conversationTitle.textContent = state.role.name;
    document.getElementById("linkButton").classList.add("is-linked");
    document.getElementById("linkText").textContent = "商品库存查询";
    updateLinkIcon(true);
    aiInput.value = "";
    updateSendState();
    closePopover();
    setAiMode("chat");
    aiInput.focus();
    showToast("AI 助手已收到任务");
  }

  function updateSendState() {
    sendButton.classList.toggle("is-disabled", !aiInput.value.trim());
  }

  function toggleLinked() {
    state.linked = !state.linked;
    document.getElementById("linkButton").classList.toggle("is-linked", state.linked);
    document.getElementById("linkText").textContent = state.linked ? "商品库存查询" : "关联当前页";
    updateLinkIcon(state.linked);
    showToast(state.linked ? "已关联当前页：商品库存查询" : "已取消关联当前页");
  }

  function attachFile() {
    const input = document.createElement("input");
    input.type = "file";
    input.style.display = "none";
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      showToast(file ? `已选择附件：${file.name}` : "未选择附件");
    });
    document.body.append(input);
    input.click();
    input.remove();
  }

  async function copyAnswer() {
    const text = assistantBody.textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast("已复制 AI 回答");
    } catch (error) {
      showToast("复制失败，请手动选择文本");
    }
  }

  function bindEvents() {
    document.getElementById("messageEntry").addEventListener("click", () => openPanel("message"));
    document.getElementById("closeMessage").addEventListener("click", closePanel);
    document.getElementById("aiEntryExpanded").addEventListener("click", () => openPanel("message"));
    compactEntry.addEventListener("click", (event) => {
      if (suppressCompactClick) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      openPanel("message");
    });
    compactEntry.addEventListener("pointerdown", startCompactDrag);
    compactEntry.addEventListener("pointermove", moveCompactDrag);
    compactEntry.addEventListener("pointerup", endCompactDrag);
    compactEntry.addEventListener("pointercancel", endCompactDrag);
    document.getElementById("aiBackButton").addEventListener("click", () => openPanel("message"));
    document.getElementById("closeAi").addEventListener("click", closePanel);
    document.getElementById("newChatButton").addEventListener("click", newConversation);
    document.getElementById("historyButton").addEventListener("click", toggleHistory);
    document.getElementById("permissionButton").addEventListener("click", togglePermission);
    document.getElementById("linkButton").addEventListener("click", toggleLinked);
    document.getElementById("sendButton").addEventListener("click", sendMessage);
    document.getElementById("attachButton").addEventListener("click", attachFile);
    document.getElementById("copyButton").addEventListener("click", copyAnswer);

    aiInput.addEventListener("input", updateSendState);
    aiInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
      }
    });

    document.getElementById("messageList").addEventListener("click", (event) => {
      const item = event.target.closest("[data-message]");
      if (!item) return;
      const role = messages[Number(item.dataset.message)];
      if (role) openAi("welcome", role);
    });

    aiPopover.addEventListener("click", (event) => {
      const history = event.target.closest("[data-history]");
      if (history) {
        const value = history.dataset.history;
        closePopover();
        if (value === "新对话") {
          newConversation();
        } else {
          aiInput.value = value;
          sendMessage();
        }
        return;
      }
      const permission = event.target.closest("[data-permission]");
      if (permission) {
        state.permission = permission.dataset.permission;
        document.getElementById("permissionText").textContent = state.permission;
        closePopover();
        showToast(`AI 权限已切换为：${state.permission}`);
      }
    });

    appStage.addEventListener("click", (event) => {
      if ((state.historyOpen || state.permissionOpen) && !event.target.closest("#aiPopover") && !event.target.closest("#historyButton") && !event.target.closest("#permissionButton")) {
        closePopover();
      }
    });

    filterBar?.addEventListener("filter-query", () => {
      renderTable();
      showToast();
    });
    filterBar?.addEventListener("filter-settings", () => showToast());
    filterBar?.addEventListener("filter-select", (event) => {
      showToast(`筛选：${event.detail.filter} = ${event.detail.value}`);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (state.historyOpen || state.permissionOpen) closePopover();
      else if (state.panel) closePanel();
    });

    window.addEventListener("resize", handleResize);
  }

  function init() {
    handleResize();
    renderTable();
    renderRole(state.role);
    renderMessages();
    updateSendState();
    bindEvents();
    if ("ResizeObserver" in window) {
      const tableScroll = document.querySelector(".table-scroll");
      if (tableScroll) new ResizeObserver(updateTableSpacer).observe(tableScroll);
    }
  }

  init();
})();
