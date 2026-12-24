/**
 * Memberi tahu Bing (dan mesin pencari lain yang memakai IndexNow) bahwa halaman situs berubah. Jalankan setelah deploy
 * selesai dan situs live sudah menampilkan versi baru:
 *
 *   node scripts/indexnow.mjs
 *
 * Yang dikirim: semua alamat di sitemap.xml yang sedang live. KEY memang publik: berkas dengan nama yang sama di
 * `public/` membuktikan bahwa pengirimnya pemilik situs.
 */
const KEY = "9a3877e463843943e86469dd1b9c4db5";
const SITE = "https://repskill.ai";

const sitemap = await fetch(`${SITE}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`sitemap.xml answered ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (urlList.length === 0) throw new Error("sitemap.xml has no addresses");

const keyLocation = `${SITE}/${KEY}.txt`;
const live = await fetch(keyLocation, { redirect: "manual" });
if (!live.ok) throw new Error(`${keyLocation} answered ${live.status}; deploy the site first`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation, urlList }),
});
if (!res.ok) throw new Error(`IndexNow answered ${res.status}: ${await res.text()}`);
console.log(`IndexNow accepted ${urlList.length} addresses (${res.status})`);
