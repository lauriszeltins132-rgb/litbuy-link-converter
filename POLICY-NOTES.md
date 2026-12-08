# Store policy check (2026-12-08)

The current policy pages were read on 2026-12-08:
- developer.chrome.com/docs/webstore/program-policies/affiliate-ads
- extensionworkshop.com/documentation/publish/add-on-policies/
- learn.microsoft.com/en-us/legal/microsoft-edge/extensions/developer-policies

| Rule | How this extension meets it |
|---|---|
| Chrome: an affiliate code only after a related user action, disclosed prominently | The code goes in only when the user clicks Open or Copy. It's disclosed in the popup, the listing and the privacy policy. |
| Chrome: never append or replace existing affiliate codes without the user knowing | Existing LitBuy invite codes are kept by default. Replacing or removing one takes an explicit click, and the popup shows which code is in use. Another agent's code (for example a KakoBuy affcode) can't apply to a LitBuy link; the popup says it isn't carried over. |
| Chrome: a tangible user benefit (discount, cashback or donation) | The benefit is LitBuy's new-user shipping discount through SMKS. **Owner: confirm the discount is still offered before you submit.** If it isn't, Chrome is a risk; Firefox and Edge have no such rule. |
| Firefox: no affiliate tags added by changing web content or redirects | The extension changes no pages and no redirects. The link is created only inside its own clearly labelled popup. |
| Firefox: `data_collection_permissions` required for new extensions | `"required": ["none"]`, `strict_min_version` 140.0 (Android 142.0) |
| Firefox: a gecko id is required for MV3 | `litbuy-link-converter@litbuyfinds.io` |
| All: minimum permissions | `activeTab` only: no host permissions, no `tabs`, no `storage`, no `clipboardWrite` |
| All: single purpose, accurate metadata, no impersonation | The name is our own brand. The listing and popup say it's unofficial and not affiliated with LitBuy or Weidian. The icon is the LitBuyFinds logo. |
| Edge: a privacy policy if data is collected | None is collected; PRIVACY.md is linked anyway. |

**Manifest:** MV3, popup only, no background script. Chrome and Edge ignore `browser_specific_settings` but may warn about it, so the chromium package strips it.
