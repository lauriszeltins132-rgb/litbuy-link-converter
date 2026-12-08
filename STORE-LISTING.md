# Store listings: LitBuyFinds Link Converter 1.1.0

## Packages (`./pack.sh`)

| Store | Upload | Notes |
|---|---|---|
| Firefox Add-ons (AMO) | `dist/litbuyfinds-link-converter-1.1.0-firefox.zip` | Keeps `browser_specific_settings` (gecko id, `data_collection_permissions: none`, Firefox 140+ / Android 142+) |
| Microsoft Edge Add-ons | `dist/litbuyfinds-link-converter-1.1.0-chromium.zip` | `browser_specific_settings` is removed |
| Chrome Web Store (not planned) | the same chromium zip | Needs the $5 developer fee; see the policy notes |

All three get the same screenshots, text and privacy URL.

## Shared text

**Name:** LitBuyFinds Link Converter

**Summary (Chrome manifest ≤132 characters, AMO ≤250):**
Unofficial tool: turn a Weidian or shopping-agent item link into a LitBuy product link. Optional, disclosed invite code.

**Description:**
LitBuyFinds Link Converter turns a Weidian item link into a LitBuy product link in one click.

How it works
• On a Weidian item page or a shopping-agent product page, click the toolbar button. The popup converts the page you're on.
• Or paste any supported link into the box.
• Then open the item on LitBuy, or copy the link.

Supported links
• Weidian item pages (weidian.com/item.html?itemID=…)
• Agent product pages that use /product/weidian/<id>
• Agent links that carry an encoded Weidian link in ?url=
Taobao, Tmall and 1688 links are recognised and clearly reported as unsupported, so you never get a broken link.

Invite code: your choice, always disclosed
• By default, links include the LitBuyFinds invite code SMKS. New LitBuy users who register with it can claim LitBuy's new-user shipping discount. LitBuyFinds.io may earn a referral reward, at no cost to you.
• Switch it off at any time with the toggle in the popup.
• If a LitBuy link already has someone else's invite code, the extension keeps it, unless you choose to replace or remove it.
• Nothing happens in the background: the extension never changes links on web pages, and it only acts when you click.

Privacy
Only the activeTab permission. No data collection, no analytics, no network requests, no remote code. Everything runs locally.

Open source under the MIT licence: https://github.com/lauriszeltins132-rgb/litbuy-link-converter
Find more items at https://litbuyfinds.io

Unofficial tool, not affiliated with or endorsed by LitBuy or Weidian.

**Category:** Shopping
**Language:** English
**Homepage / support:** https://github.com/lauriszeltins132-rgb/litbuy-link-converter
**Privacy policy URL:** https://github.com/lauriszeltins132-rgb/litbuy-link-converter/blob/main/PRIVACY.md
**Licence:** MIT

## Store form answers
- **Single purpose (Chrome/Edge):** converts a Weidian or shopping-agent item link, from the current tab or pasted by the user, into a LitBuy product link.
- **activeTab justification:** reads the current tab's URL only after the user clicks the toolbar button, so it can convert that item page's link. There are no host permissions.
- **Remote code:** none.
- **Data use (Chrome) / Data collection (AMO):** none collected. On AMO this is declared in the manifest as `data_collection_permissions: ["none"]`.
- **Affiliate disclosure (Chrome Affiliate Ads policy):**
  - The code is added only through a user action (Open or Copy).
  - It is disclosed in the listing, in the popup and in the privacy policy.
  - The user benefit is LitBuy's new-user shipping discount.
  - The user can switch it off.
  - Existing LitBuy codes are never replaced without the user choosing to.
- **Firefox reviewer notes:** no build step and no minified, bundled or obfuscated code. `converter.js` is a copy of the repo's `index.js`, and a test checks they match. The font is Plus Jakarta Sans under the SIL OFL; the licence is included in `fonts/OFL.txt`.

## Images
| Asset | File | Stores |
|---|---|---|
| Icon 128×128 | `extension/icons/128.png` | Chrome, Edge (store logo: 300×300 recommended, 128 minimum; use `store/icon-300.png`) |
| Screenshots 1280×800 | `store/screenshots/1-*.png` … `4-*.png` | All three (Chrome max 5, Edge max 6) |
| Small promo tile 440×280 | `store/screenshots/promo-440x280.png` | Chrome and Edge (optional) |

## Wording rules
- Never use "rep" or "replica" in the listing, the screenshots or replies to reviews.
- Don't call it "official", and don't use LitBuy's own logo.
- Don't promise specific amounts ("$500", "40%"): the discount is LitBuy's offer and can change.

## Real-browser QA, 2026-12-08 (these zips, before submission)
| Check | Firefox 162 (toolbar button, real activeTab) | Edge 158 (chromium zip, unpacked) |
|---|---|---|
| Install and permissions | No warnings; `activeTab` only, no origins, data collection `none` | `activeTab` only, no origins |
| Current-tab detection | Weidian, HipoBuy, KakoBuy `?url=` convert; Taobao reports unsupported; other sites stay idle | Same results; tested with a test-only copy that adds tab access, because Edge grants `activeTab` only on a real toolbar click, which automation can't send |
| Manual paste | Pass | KakoBuy (other agent's code noted), invalid text, Taobao, a LitBuy link with code FRIEND (kept), Weidian |
| Copy | "Copied ✓"; clipboard holds the exact link | Same |
| Open on LitBuy | New tab with the LitBuy link; popup closes | Same |
| Invite-code toggle | Off gives a link without a code; the choice persists after reopening | Same |
| Light and dark | Follows the browser theme | Follows the system or browser setting |

Fixed during QA: in Firefox, a broken profile made `localStorage` throw and stopped the popup. Storage errors now fall back to the default (code on), so the popup works anyway.
