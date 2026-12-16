const USERS_URL = "https://raw.githubusercontent.com/phamduykhanh31082006-star/locket-pdk/main/scripts/users.json?t=" + Date.now();

const url = $request.url || "";
// Chỉ bắt đúng endpoint chính /v1/subscribers/{uid}, bỏ qua /offerings, /attributes...
const match = url.match(/\/v1\/subscribers\/([^\/\?]+)$/);
const userId = match ? decodeURIComponent(match[1]) : "";

// Bỏ qua nếu không có ID hoặc là ID ẩn danh tạm thời của RevenueCat
if (!userId || userId.startsWith("$RCAnonymousID") || userId.length < 20) {
  $done({});
} else {
  let obj = {};
  try {
    if ($response.body && $response.body.trim().startsWith("{")) {
      obj = JSON.parse($response.body);
    }
  } catch (e) {
    obj = {};
  }

  function getTodayVN() {
    const vnTime = new Date(Date.now() + 7 * 3600 * 1000);
    return vnTime.toISOString().slice(0, 10);
  }

  function sendDailyThanks(title, subtitle, body, key) {
    try {
      const today = getTodayVN();
      const lastDate = $persistentStore.read(key) || "";
      if (lastDate !== today) {
        $notification.post(title, subtitle, body);
        $persistentStore.write(today, key);
      }
    } catch (e) {}
  }

  function sendAlertNoti(title, subtitle, body, key) {
    try {
      const now = Date.now();
      const lastNoti = Number($persistentStore.read(key) || 0);
      if (now - lastNoti >= 2 * 60 * 1000) {
        $notification.post(title, subtitle, body);
        $persistentStore.write(String(now), key);
      }
    } catch (e) {}
  }

  $httpClient.get({ url: USERS_URL }, function (error, response, data) {
    if (error || !data) {
      $done({});
      return;
    }

    let users = {};
    try {
      users = JSON.parse(data);
    } catch (e) {
      $done({});
      return;
    }

    const expireStr = users[userId];

    // 1. Chưa kích hoạt
    if (!expireStr) {
      sendAlertNoti(
        "👑 LOCKET GOLD — CHƯA KÍCH HOẠT",
        "Bấm vào thông báo này để copy ID",
        userId + "\n\nCopy mã ID bên trên và gửi cho Phạm Duy Khánh (0347599605) để kích hoạt gói VIP.",
        "pdk_noti_unreg_" + userId
      );
      $done({});
      return;
    }

    const expireTime = new Date(expireStr).getTime();

    // 2. Đã hết hạn
    if (isNaN(expireTime) || Date.now() > expireTime) {
      sendAlertNoti(
        "👑 LOCKET GOLD — ĐÃ HẾT HẠN",
        "Gói VIP đã hết hạn sử dụng",
        "ID: " + userId + "\nLiên hệ Phạm Duy Khánh (0347599605) hoặc locket.khoapp.click để gia hạn.",
        "pdk_noti_exp_" + userId
      );
      $done({});
      return;
    }

    // 3. Còn hạn -> Bơm đầy đủ cấu trúc Gold (kể cả khi server trả về 304 body rỗng)
    const nowIso = new Date().toISOString();
    const joinDate = "2006-08-31T00:00:00Z";
    const expireIso = new Date(expireTime).toISOString();
    const productId = "com.ohoang7.premium.yearly";

    obj.request_date = nowIso;
    obj.request_date_ms = Date.now();
    obj.subscriber = obj.subscriber || {};
    obj.subscriber.first_seen = joinDate;
    obj.subscriber.last_seen = nowIso;
    obj.subscriber.management_url = null;
    obj.subscriber.non_subscriptions = obj.subscriber.non_subscriptions || {};
    obj.subscriber.other_purchases = obj.subscriber.other_purchases || {};
    obj.subscriber.original_application_version = obj.subscriber.original_application_version || "1.0";
    obj.subscriber.original_purchase_date = joinDate;
    obj.subscriber.original_app_user_id = userId;

    obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
    obj.subscriber.subscriptions[productId] = {
      auto_resume_date: null,
      billing_issues_detected_at: null,
      expires_date: expireIso,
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
      expires_date: expireIso,
      grace_period_expires_date: null,
      product_identifier: productId,
      purchase_date: joinDate
    };
    obj.subscriber.entitlements.Gold = goldEntitlement;
    obj.subscriber.entitlements.gold = goldEntitlement;

    let headers = Object.assign({}, $response.headers);
    delete headers["etag"];
    delete headers["ETag"];
    delete headers["x-revenuecat-etag"];
    delete headers["X-RevenueCat-ETag"];
    headers["Content-Type"] = "application/json; charset=utf-8";

    const expireDateOnly = expireStr.split("T")[0];

    sendDailyThanks(
      "👑 LOCKET GOLD — PDKteam",
      "Cảm ơn bạn đã tin tưởng sử dụng!",
      "Hạn VIP đến: " + expireDateOnly + "\nHỗ trợ: Phạm Duy Khánh (0347599605) - locket.khoapp.click",
      "pdk_daily_thanks_" + userId
    );

    $done({
      status: 200,
      headers: headers,
      body: JSON.stringify(obj)
    });
  });
}
