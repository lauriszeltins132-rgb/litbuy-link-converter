# litbuy-link-converter

Convert a Weidian item link, or a shopping-agent link that points to a Weidian item, into a LitBuy product link. Plain JavaScript with zero dependencies. MIT licence.

Want it in your browser instead? Use the live converter: **[LitBuy agent link converter](https://litbuyfinds.io/guides/how-to-use-litbuy-agent-links)**.

## Supported links

| Input | Example |
|---|---|
| Weidian item | `https://weidian.com/item.html?itemID=7908673244` |
| Agent product path | `https://hipobuy.com/product/weidian/7908673244` |
| Agent `?url=` link (encoded once or twice) | `https://www.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7908673244` |

All three give `https://litbuy.com/product/weidian/7908673244?inviteCode=SMKS`.

**Weidian only.** Taobao, Tmall and 1688 links are recognised and returned as `unsupported`, so you never get a broken link.

## Usage

```js
import { convertToLitBuyLink } from "./index.js";

convertToLitBuyLink("https://weidian.com/item.html?itemID=7908673244");
// { ok: true, itemId: "7908673244", url: "https://litbuy.com/product/weidian/7908673244?inviteCode=SMKS" }

convertToLitBuyLink("https://item.taobao.com/item.htm?id=1");
// { ok: false, reason: "unsupported", platform: "Taobao" }
```

Options and helpers:

```js
convertToLitBuyLink(link, { inviteCode: null });   // no invite code
convertToLitBuyLink(link, { inviteCode: "ABC" });  // your own code
findReferralCode(link);       // { param, value, appliesToLitBuy } or null
extractWeidianItemId(link);   // "7908673244" or null
```

## Browser extension: LitBuyFinds Link Converter

`extension/` is a Manifest V3 popup extension for Firefox and Edge (and Chromium browsers in general).

- **Current tab:** click the toolbar button on a Weidian or agent item page and the LitBuy link is ready.
- **Manual input:** paste any supported link instead.
- **Actions:** open the item on LitBuy, or copy the link.
- **Invite code under your control:** SMKS is added by default and disclosed in the popup. A toggle switches it off. A LitBuy link that already has an invite code keeps it unless you choose to replace or remove it.
- **Privacy:** `activeTab` only. No data collection, network requests or remote code (see [PRIVACY.md](PRIVACY.md)).

Build the store packages with `./pack.sh`:

| Zip | Store |
|---|---|
| `dist/litbuyfinds-link-converter-<version>-firefox.zip` | Firefox Add-ons |
| `dist/litbuyfinds-link-converter-<version>-chromium.zip` | Edge Add-ons and Chrome Web Store (no Firefox-only manifest keys) |

Store text and images are in [STORE-LISTING.md](STORE-LISTING.md) and `store/screenshots/`. The policy check is in [POLICY-NOTES.md](POLICY-NOTES.md).

To load it unpacked:
- **Firefox:** go to `about:debugging` → This Firefox → Load Temporary Add-on, then pick `extension/manifest.json`.
- **Edge:** go to `edge://extensions`, turn on Developer mode, choose Load unpacked, then pick `extension/`.

Font: Plus Jakarta Sans, SIL Open Font License (`extension/fonts/OFL.txt`).

## Tests

```sh
node --test
```

Needs Node 18 or later.

## Disclosure

Generated links include the LitBuyFinds invite code `SMKS`. Signing up to LitBuy through it can earn LitBuyFinds.io a referral reward, and it costs you nothing extra. To use your own code or none, pass the `inviteCode` option.

This project is not affiliated with or endorsed by LitBuy or Weidian.
