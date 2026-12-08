import { convertToLitBuyLink, findReferralCode, LITBUY_INVITE_CODE } from "./converter.js";

const $ = (id) => document.getElementById(id);
const input = $("input"), result = $("result"), message = $("message"), output = $("output");
const urlEl = $("url"), notice = $("notice"), openBtn = $("open"), copyBtn = $("copy");
const include = $("include"), source = $("source");

const PREF = "includeInviteCode";
// Storage can throw in Firefox (damaged profile, strict privacy settings): fall back to the default.
function readPref() {
  try { return localStorage.getItem(PREF) !== "false"; } catch { return true; }
}
function savePref(value) {
  try { localStorage.setItem(PREF, String(value)); } catch { /* choice lasts for this popup only */ }
}
include.checked = readPref();
let replaceExisting = false; // user chose SMKS over a LitBuy code already in the link
let url = null;

const IDLE = "Paste a link, or open this on a Weidian or agent item page.";

function inviteCodeFor(ref) {
  if (ref?.appliesToLitBuy && !replaceExisting) return ref.value;
  return include.checked ? LITBUY_INVITE_CODE : null;
}

function render() {
  const text = input.value;
  const ref = findReferralCode(text);
  const conversion = convertToLitBuyLink(text, { inviteCode: inviteCodeFor(ref) });
  url = conversion.ok ? conversion.url : null;
  output.hidden = !url;
  copyBtn.textContent = "Copy link";
  copyBtn.classList.remove("done");

  if (conversion.ok) {
    result.dataset.state = "success";
    message.textContent = "LitBuy link ready";
    urlEl.textContent = url;
    urlEl.title = url;
    renderNotice(ref);
    return;
  }
  renderNotice(null);
  if (conversion.reason === "empty") {
    result.dataset.state = "idle";
    message.textContent = IDLE;
  } else {
    result.dataset.state = "error";
    message.textContent = conversion.reason === "unsupported"
      ? `${conversion.platform} links aren't supported. This tool converts Weidian items only.`
      : "No Weidian item found. Paste a Weidian item link or an agent link to a Weidian item.";
  }
}

function renderNotice(ref) {
  notice.replaceChildren();
  notice.hidden = true;
  if (!ref || ref.value === LITBUY_INVITE_CODE) return;
  notice.hidden = false;
  if (!ref.appliesToLitBuy) {
    notice.append(`The original link's referral code (${ref.value}) belongs to another agent and isn't carried over.`);
    return;
  }
  const button = document.createElement("button");
  button.type = "button";
  button.className = "linkbtn";
  if (replaceExisting) {
    notice.append(include.checked ? `Using SMKS instead of ${ref.value}. ` : `Invite code ${ref.value} removed. `);
    button.textContent = `Keep ${ref.value}`;
  } else {
    notice.append(`This link already has invite code ${ref.value}, so we kept it. `);
    button.textContent = include.checked ? "Use SMKS instead" : "Remove it";
  }
  button.addEventListener("click", () => {
    replaceExisting = !replaceExisting;
    render();
  });
  notice.append(button);
}

input.addEventListener("input", () => {
  replaceExisting = false;
  source.hidden = true;
  render();
});
include.addEventListener("change", () => {
  savePref(include.checked);
  render();
});

openBtn.addEventListener("click", () => {
  if (!url) return;
  // tabs.create needs no permission; window.open is the fallback outside the extension.
  if (globalThis.chrome?.tabs?.create) {
    chrome.tabs.create({ url });
    window.close();
  } else {
    window.open(url, "_blank", "noopener");
  }
});

copyBtn.addEventListener("click", async () => {
  if (!url) return;
  let copied = false;
  try {
    await navigator.clipboard.writeText(url);
    copied = true;
  } catch {
    // Older engines: copy from a temporary selection.
    const area = document.createElement("textarea");
    area.value = url;
    document.body.append(area);
    area.select();
    copied = document.execCommand("copy");
    area.remove();
  }
  copyBtn.textContent = copied ? "Copied ✓" : "Copy failed";
  copyBtn.classList.toggle("done", copied);
  if (!copied) urlEl.focus();
  setTimeout(() => {
    copyBtn.textContent = "Copy link";
    copyBtn.classList.remove("done");
  }, 1800);
});

render();

// activeTab: the current tab's URL is readable only after the user clicks the toolbar button.
const tabs = globalThis.chrome?.tabs;
if (tabs?.query) {
  tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    if (!tab?.url || input.value) return;
    const check = convertToLitBuyLink(tab.url);
    if (check.ok || check.reason === "unsupported") {
      input.value = tab.url;
      source.hidden = false;
      render();
    }
  });
}
