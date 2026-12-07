// Weidian / shopping-agent link → LitBuy product link. Zero dependencies.
// Source of truth: litbuyfinds.io (src/lib/agent-link-converter.ts, src/lib/weidian-link.ts).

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

/**
 * Pasted Weidian or agent link → LitBuy product link with the invite code.
 * @param {string} input
 * @returns {LinkConversion}
 */
export function convertToLitBuyLink(input) {
  const text = input.trim();
  if (!text) return { ok: false, reason: "empty" };

  const itemId = extractWeidianItemId(text);
  if (itemId) {
    return {
      ok: true,
      itemId,
      url: `https://litbuy.com/product/weidian/${itemId}?inviteCode=${LITBUY_INVITE_CODE}`,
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
