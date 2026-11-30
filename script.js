"use strict";
(() => {
  const button = document.getElementById("copy-address");
  const toast = document.getElementById("toast");
  const address = document.getElementById("address");
  if (!button || !toast || !address) return;
  button.hidden = false;
  let timer;
  button.addEventListener("click", async () => {
    const text = address.textContent.trim();
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch { /* Use the selected-address fallback below. */ }
    if (!copied) {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
        try { copied = document.execCommand("copy"); } catch { copied = false; }
        if (copied) selection.removeAllRanges();
      }
    }
    toast.textContent = copied ? "주소를 복사했습니다." : "주소를 선택했습니다. 길게 누르거나 Ctrl+C로 복사해 주세요.";
    toast.classList.add("is-visible");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("is-visible"), 3600);
  });
})();
