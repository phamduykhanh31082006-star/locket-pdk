let rawBody = ($request && $request.body) ? String($request.body) : "";
let rawLower = rawBody.toLowerCase();

let isQuote = (
  rawLower.includes("quote") ||
  rawLower.includes("famous_modern_figures") ||
  rawLower.includes("attribution")
);

try {
  $persistentStore.write(isQuote ? "quote" : "news", "pdk_last_caption_mode");
  $persistentStore.write(rawBody.slice(0, 500), "pdk_last_caption_req");
} catch (e) {}

console.log("[PDK_Caption_Req] mode=" + (isQuote ? "quote" : "news") + " | body=" + rawBody.slice(0, 200));
$done({});
