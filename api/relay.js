export default async function handler(req, res) {
  const url = new URL(req.url, "https://localhost");
  const prefix = url.searchParams.get("__prefix");
  const path = url.searchParams.get("__path");
  if ((prefix !== "fapi" && prefix !== "futures") || !path) {
    return res.status(403).json({ error: "Forbidden" });
  }
  url.searchParams.delete("__prefix");
  url.searchParams.delete("__path");
  const qs = url.searchParams.toString();
  const upstream = `https://fapi.binance.com/${prefix}/${path}${qs ? "?" + qs : ""}`;
  const r = await fetch(upstream, { headers: { Accept: "application/json" } });
  const text = await r.text();
  res.status(r.status);
  res.setHeader("content-type", r.headers.get("content-type") || "application/json");
  return res.send(text);
}
