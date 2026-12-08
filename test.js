import assert from "node:assert/strict";
import test from "node:test";
import { convertToLitBuyLink, findReferralCode, LITBUY_INVITE_CODE } from "./index.js";

const ID = "7908673244";
const W = `https://weidian.com/item.html?itemID=${ID}`;
const LITBUY = `https://litbuy.com/product/weidian/${ID}?inviteCode=${LITBUY_INVITE_CODE}`;

test("converts Weidian and agent links to a LitBuy link with the invite code", () => {
  assert.equal(LITBUY_INVITE_CODE, "SMKS");
  for (const link of [
    W,
    `  ${W}&wfr=c `,
    `https://hipobuy.com/product/weidian/${ID}`,
    `https://litbuy.com/product/weidian/${ID}?inviteCode=OTHER`,
    `https://www.kakobuy.com/item/details?url=${encodeURIComponent(W)}&affcode=abc`,
  ]) {
    assert.deepEqual(convertToLitBuyLink(link), { ok: true, itemId: ID, url: LITBUY }, link);
  }
});

test("names unsupported platforms instead of building a link", () => {
  const cases = [
    ["https://item.taobao.com/item.htm?id=123456789", "Taobao"],
    ["https://detail.tmall.com/item.htm?id=123456789", "Tmall"],
    ["https://detail.1688.com/offer/123456789.html", "1688"],
    ["https://litbuy.com/product/taobao/123456789", "Taobao"],
    [`https://www.kakobuy.com/item/details?url=${encodeURIComponent("https://item.taobao.com/item.htm?id=1")}`, "Taobao"],
  ];
  for (const [link, platform] of cases) {
    assert.deepEqual(convertToLitBuyLink(link), { ok: false, reason: "unsupported", platform }, link);
  }
});

test("rejects empty and unreadable input", () => {
  assert.deepEqual(convertToLitBuyLink("   "), { ok: false, reason: "empty" });
  for (const text of ["nike hoodie", "https://example.com/item/1", "%E0%A4%A", "javascript:alert(1)"]) {
    assert.deepEqual(convertToLitBuyLink(text), { ok: false, reason: "unrecognized" }, text);
  }
});

test("extension/converter.js is an exact copy of index.js", async () => {
  const { readFile } = await import("node:fs/promises");
  assert.equal(await readFile("extension/converter.js", "utf8"), await readFile("index.js", "utf8"),
    "run `npm run pack` after changing index.js");
});

test("inviteCode option: custom, none, and invalid values", () => {
  const base = `https://litbuy.com/product/weidian/${ID}`;
  assert.equal(convertToLitBuyLink(W, { inviteCode: "ABC_1" }).url, `${base}?inviteCode=ABC_1`);
  assert.equal(convertToLitBuyLink(W, { inviteCode: null }).url, base);
  assert.equal(convertToLitBuyLink(W, { inviteCode: "" }).url, base);
  assert.equal(convertToLitBuyLink(W, { inviteCode: "x&evil=1" }).url, base);
});

test("findReferralCode reports existing codes and whether they belong to LitBuy", () => {
  assert.equal(findReferralCode(W), null);
  assert.deepEqual(findReferralCode(`https://litbuy.com/product/weidian/${ID}?inviteCode=OTHER`),
    { param: "inviteCode", value: "OTHER", appliesToLitBuy: true });
  assert.deepEqual(findReferralCode(`https://www.kakobuy.com/item/details?url=${encodeURIComponent(W)}&affcode=abc`),
    { param: "affcode", value: "abc", appliesToLitBuy: false });
  assert.equal(findReferralCode("https://litbuy.com/x?inviteCode=%3Cscript%3E"), null);
  assert.deepEqual(findReferralCode("https://evil-litbuy.com.example/x?inviteCode=A"),
    { param: "inviteCode", value: "A", appliesToLitBuy: false });
});
