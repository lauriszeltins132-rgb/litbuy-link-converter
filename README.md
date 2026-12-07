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

`extractWeidianItemId(text)` is exported as well, for when you only need the item ID.

## Browser extension

`extension/` is a Manifest V3 extension for Firefox and Edge. Click the toolbar button on a Weidian or agent item page to get the LitBuy link, or paste a link. It uses only the `activeTab` permission and collects nothing (see [PRIVACY.md](PRIVACY.md)).

- Build the store zip with `./pack.sh`. It copies `index.js` into the extension and writes `dist/litbuy-link-converter-<version>.zip`.
- To load it unpacked:
  - Firefox: `about:debugging` → This Firefox → Load Temporary Add-on, then pick `extension/manifest.json`.
  - Edge: `edge://extensions` → Developer mode → Load unpacked, then pick `extension/`.

## Tests

```sh
node --test
```

Needs Node 18 or later.

## Disclosure

Generated links include the LitBuyFinds invite code `SMKS`. Signing up to LitBuy through it can earn LitBuyFinds.io a referral reward, and it costs you nothing extra. To use your own code, change `LITBUY_INVITE_CODE` in `index.js`.

This project is not affiliated with or endorsed by LitBuy or Weidian.
