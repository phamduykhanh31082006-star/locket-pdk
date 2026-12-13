let obj = {};
try {
  obj = JSON.parse($response.body || "{}");
} catch (e) {
  obj = {};
}

const url = $request.url;
let userId = "70B24288-83C4-4035-B001-573285B21AE2";
if (url.includes("/v1/subscribers/")) {
  userId = url.split("/v1/subscribers/")[1].split("?")[0].replace(/\//g, "");
}

obj["Attention"] = "Chuc mung ban! Pham Duy Khanh - Locket Gold da kich hoat (khoapp.click)!";
obj.subscriber = obj.subscriber || {};
obj.subscriber.first_seen = "2026-12-12T00:00:00Z";
obj.subscriber.last_seen = "2026-12-12T00:00:00Z";
obj.subscriber.original_purchase_date = "2026-12-12T00:00:00Z";
if (userId) {
  obj.subscriber.original_app_user_id = userId;
}

obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
obj.subscriber.subscriptions["com.ohoang7.premium.yearly"] = {
  is_sandbox: false,
  ownership_type: "PURCHASED",
  billing_issues_detected_at: null,
  period_type: "normal",
  expires_date: "2099-12-18T01:04:17Z",
  grace_period_expires_date: null,
  unsubscribe_detected_at: null,
  original_purchase_date: "2026-12-12T00:00:00Z",
  purchase_date: "2026-12-12T00:00:00Z",
  store: "app_store"
};

obj.subscriber.entitlements = obj.subscriber.entitlements || {};
obj.subscriber.entitlements["Gold"] = {
  grace_period_expires_date: null,
  purchase_date: "2026-12-12T00:00:00Z",
  product_identifier: "com.ohoang7.premium.yearly",
  expires_date: "2099-12-18T01:04:17Z"
};

let headers = $response.headers;
delete headers["etag"];
delete headers["ETag"];
delete headers["x-revenuecat-etag"];

$done({ status: 200, headers: headers, body: JSON.stringify(obj) });
