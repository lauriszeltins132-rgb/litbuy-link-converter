import { convertToLitBuyLink } from "./converter.js";

const input = document.getElementById("input");
const status = document.getElementById("status");
const openBtn = document.getElementById("open");
const copyBtn = document.getElementById("copy");
let url = null;

function render(text, fromTab) {
  const result = convertToLitBuyLink(text);
  url = result.ok ? result.url : null;
  openBtn.disabled = copyBtn.disabled = !url;
  status.className = "";
  if (result.ok) status.textContent = url;
  else if (result.reason === "unsupported") {
    status.className = "error";
    status.textContent = `${result.platform} links aren't supported yet. Weidian items only.`;
  } else if (result.reason === "unrecognized" && !fromTab) {
    status.className = "error";
    status.textContent = "No Weidian item found in that link.";
  } else status.textContent = "";
}

input.addEventListener("input", () => render(input.value, false));
openBtn.addEventListener("click", () => {
  if (!url) return;
  // tabs.create needs no permission; window.open is the fallback outside the extension.
  if (globalThis.chrome?.tabs?.create) chrome.tabs.create({ url });
  else window.open(url, "_blank", "noopener");
});
copyBtn.addEventListener("click", async () => {
  if (!url) return;
  await navigator.clipboard.writeText(url);
  copyBtn.textContent = "Copied";
  setTimeout(() => (copyBtn.textContent = "Copy link"), 1500);
});

// activeTab: the current tab's URL is readable only after the user clicks the toolbar button.
const tabs = globalThis.chrome?.tabs;
if (tabs?.query) {
  tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    if (tab?.url && convertToLitBuyLink(tab.url).ok) {
      input.value = tab.url;
      render(tab.url, true);
    }
  });
}
