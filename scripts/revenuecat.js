let obj = {};
try {
  if ($response.body && $response.body.trim().startsWith("{")) {
    obj = JSON.parse($response.body);
  }
} catch (e) {
  obj = {};
}

const url = $request.url || "";
let userId = "";
if (url.includes("/v1/subscribers/")) {
  userId = decodeURIComponent(url.split("/v1/subscribers/")[1].split("?")[0].replace(/\//g, ""));
}

const nowIso = new Date().toISOString();
const joinDate = "2006-08-31T00:00:00Z"; // Ngày tham gia Gold PDKteam (12/12/2026)
const expireDate = "2099-12-31T23:59:59Z";
const productId = "com.ohoang7.premium.yearly";

obj.request_date = nowIso;
obj.request_date_ms = Date.now();
obj.subscriber = obj.subscriber || {};

// Ép ghi đè cứng first_seen để Locket hiển thị đúng ngày tham gia Gold
obj.subscriber.first_seen = joinDate;
obj.subscriber.last_seen = nowIso;
obj.subscriber.original_purchase_date = joinDate;

if (userId) {
  obj.subscriber.original_app_user_id = userId;
}

obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
obj.subscriber.subscriptions[productId] = {
  auto_resume_date: null,
  billing_issues_detected_at: null,
  expires_date: expireDate,
  grace_period_expires_date: null,
  is_sandbox: false,
  original_purchase_date: joinDate,
  ownership_type: "PURCHASED",
  period_type: "normal",
  purchase_date: joinDate,
  refunded_at: null,
  store: "app_store",
  unsubscribe_detected_at: null
};

obj.subscriber.entitlements = obj.subscriber.entitlements || {};

const goldEntitlement = {
  expires_date: expireDate,
  grace_period_expires_date: null,
  product_identifier: productId,
  purchase_date: joinDate
};

obj.subscriber.entitlements["Gold"] = goldEntitlement;
obj.subscriber.entitlements["gold"] = goldEntitlement;

let headers = Object.assign({}, $response.headers);
delete headers["etag"];
delete headers["ETag"];
delete headers["x-revenuecat-etag"];
delete headers["X-RevenueCat-ETag"];
headers["Content-Type"] = "application/json; charset=utf-8";

// Hiển thị thông báo mỗi khi vào Locket và nhận diện Locket Gold
// Hiển thị thông báo mỗi khi vào Locket và nhận diện Locket Gold
try {
  const now = Date.now();
  const lastNoti = Number($persistentStore.read("pdk_gold_last_noti") || 0);
  if (now - lastNoti > 5000) {
    $notification.post(
      "👑 LOCKET GOLD",
      "Kích hoạt thành công",
      "Cảm ơn bạn đã sử dụng Locket Gold By Phạm Duy Khánh 0347599605"
    );
    $persistentStore.write(String(now), "pdk_gold_last_noti");
  }
} catch (e) {}

$done({
  status: 200,
  headers: headers,
  body: JSON.stringify(obj)
});
