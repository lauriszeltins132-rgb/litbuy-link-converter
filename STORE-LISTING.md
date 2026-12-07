# Store listing text (Firefox Add-ons and Edge Add-ons)

**Name:** LitBuy Link Converter
**Category:** Shopping
**Homepage / support:** https://github.com/lauriszeltins132-rgb/litbuy-link-converter
**Privacy policy:** https://github.com/lauriszeltins132-rgb/litbuy-link-converter/blob/main/PRIVACY.md
**Licence:** MIT

**Summary (≤ 132 characters):**
Turn a Weidian or shopping-agent item link into a LitBuy product link. Includes the LitBuyFinds invite code SMKS.

**Description:**
On a Weidian item page or a shopping-agent product page, click the toolbar button to get the same item as a LitBuy product link. You can also paste a link into the box.

Supported links:
- Weidian item pages (weidian.com/item.html?itemID=…)
- Agent product pages that use /product/weidian/<id>
- Agent links that carry an encoded Weidian link in ?url=

Weidian items only. Taobao, Tmall and 1688 links are recognised and reported as unsupported.

Disclosure: generated links include the LitBuyFinds invite code SMKS, which may earn LitBuyFinds.io a referral reward at no cost to you. The extension only acts when you click it, and it never changes links on pages.

Privacy: it uses the activeTab permission only and collects no data. Everything runs locally.

Not affiliated with or endorsed by LitBuy or Weidian. Open source (MIT).

**Permission justification (activeTab):** reads the current tab's address only after the user clicks the toolbar button, to convert it into a LitBuy link.

**Firefox reviewer notes:** no build step, no minified or remote code. The zip is the `extension/` folder (`./pack.sh`). `converter.js` is a copy of the root `index.js`, and a test checks they match.

**Wording rule:** keep "rep" and "replica" out of the listing, screenshots and reviews replies.
