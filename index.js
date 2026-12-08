// Weidian / shopping-agent link → LitBuy product link. Zero dependencies.
// Parser shared with litbuyfinds.io (src/lib/weidian-link.ts); invite-code options are extension-only.

export const LITBUY_INVITE_CODE = "SMKS";

/**
 * Weidian item ID from a pasted link, or null. Reads:
 * - Weidian:      weidian.com/item.html?itemID=… (any subdomain, any param order, itemId too)
 * - Agent:        …/product/weidian/<id> (LitBuy, OopBuy, HipoBuy, …)
 * - Agent ?url=:  …?url=<encoded Weidian link> (KakoBuy, AllChinaBuy, iTaoBuy, …)
 * @param {string} text
 * @returns {string | null}
 */
export function extractWeidianItemId(text) {
  let value = text.trim();
  // ?url= links carry the Weidian link percent-encoded, sometimes twice.
  for (let pass = 0; pass < 3; pass += 1) {
    const agent = value.match(/\/product\/weidian\/(\d+)/i);
    if (agent) return agent[1];
    if (/weidian\.com\//i.test(value)) {
      const item = value.match(/\bitemid=(\d+)/i);
      if (item) return item[1];
    }
    let decoded;
    try {
      decoded = decodeURIComponent(value);
    } catch {
      return null;
    }
    if (decoded === value) return null;
    value = decoded;
  }
  return null;
}

// Only Weidian items convert; these are named instead of producing a broken link.
const UNSUPPORTED = [
  [/tmall\.com|\/product\/tmall\//i, "Tmall"],
  [/taobao\.com|\/product\/taobao\/|platform=taobao/i, "Taobao"],
  [/1688\.com|\/product\/1688\/|platform=(1688|ali_?1688)/i, "1688"],
];

/**
 * @typedef {{ ok: true, itemId: string, url: string }
 *   | { ok: false, reason: "empty" | "unrecognized" }
 *   | { ok: false, reason: "unsupported", platform: "Taobao" | "Tmall" | "1688" }} LinkConversion
 */

const CODE_PATTERN = /^[A-Za-z0-9_-]{1,32}$/;
const REFERRAL_PARAM = /[?&#](invitecode|invite_code|affcode|aff_code|aff|ref|referral|partnercode)=([^&#\s]+)/i;

/**
 * Referral or invite code already in a pasted link, or null.
 * `appliesToLitBuy` is true when it is a LitBuy link's own invite code (which a converter should keep).
 * @param {string} input
 * @returns {{ param: string, value: string, appliesToLitBuy: boolean } | null}
 */
export function findReferralCode(input) {
  const text = input.trim();
  const match = text.match(REFERRAL_PARAM);
  if (!match) return null;
  let value = match[2];
  try {
    value = decodeURIComponent(value);
  } catch {
    return null;
  }
  if (!CODE_PATTERN.test(value)) return null;
  const appliesToLitBuy =
    /^(https?:\/\/)?([\w-]+\.)*litbuy\.com\//i.test(text) && /^invite_?code$/i.test(match[1]);
  return { param: match[1], value, appliesToLitBuy };
}

/**
 * Pasted Weidian or agent link → LitBuy product link.
 * `inviteCode` defaults to LITBUY_INVITE_CODE; pass null or "" for a link without any code.
 * @param {string} input
 * @param {{ inviteCode?: string | null }} [options]
 * @returns {LinkConversion}
 */
export function convertToLitBuyLink(input, { inviteCode = LITBUY_INVITE_CODE } = {}) {
  const text = input.trim();
  if (!text) return { ok: false, reason: "empty" };

  const itemId = extractWeidianItemId(text);
  if (itemId) {
    const code = inviteCode && CODE_PATTERN.test(inviteCode) ? inviteCode : null;
    return {
      ok: true,
      itemId,
      url: `https://litbuy.com/product/weidian/${itemId}` + (code ? `?inviteCode=${code}` : ""),
    };
  }

  let decoded = text;
  try {
    decoded = decodeURIComponent(decodeURIComponent(text));
  } catch {
    // keep the raw text; malformed escapes just mean we can't read it
  }
  for (const [pattern, platform] of UNSUPPORTED) {
    if (pattern.test(decoded)) return { ok: false, reason: "unsupported", platform };
  }
  return { ok: false, reason: "unrecognized" };
}
