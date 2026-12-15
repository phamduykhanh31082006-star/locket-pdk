let body = $response.body;
if (body && body.trim().startsWith("{")) {
  try {
    let rcData = JSON.parse(body);
    let entries = rcData.entries || {};
    rcData.entries = entries;

    // Các tính năng mặc định của bộ PDK
    entries["overlay_navigator_enabled"] = "true";
    entries["beta_features_enabled"] = "true";
    entries["calendar_rewind_enabled"] = "true";
    entries["moment_views_enabled"] = "true";
    entries["notify_moment_views"] = "true";
    entries["reply_moment_photo_enabled"] = "true";
    entries["camera_styles_premium"] = "[]";
    entries["live_photos"] = '{"capture":true,"viewing":true,"catch_up":true,"duration":30,"max_duration":30}';

    // Kích hoạt nút ổ khóa Riêng tư / Chỉ mình tôi (Private Moments)
    entries["private_moments_enabled"] = "true";
    entries["private_moment_enabled"] = "true";
    entries["only_me_enabled"] = "true";
    entries["private_post_enabled"] = "true";
    entries["private_posts_enabled"] = "true";
    entries["self_moment_enabled"] = "true";
    entries["enable_private_moments"] = "true";
    entries["private_audience_enabled"] = "true";

    // Cấu hình Caption & Overlay giữ nguyên từ bản gốc
    entries["overlay_dynamic_captions"] = JSON.stringify([
      "standard", "poll", "quote", "breaking_news", "news", "marquee", "live_news"
    ]);
    entries["overlays_v2_config"] = JSON.stringify({
      suggestions_enabled: true,
      logging_enabled: false,
      remember_suggestions: false,
      fetch_from_server: true
    });

    let ovItems = [];
    if (entries["overlay_items"]) {
      try {
        ovItems = JSON.parse(entries["overlay_items"]);
      } catch (e) {
        ovItems = [];
      }
    }
    if (!Array.isArray(ovItems)) ovItems = [];

    let generalSec = ovItems.find(s => s && String(s.section || "").toLowerCase() === "general");
    if (!generalSec) {
      generalSec = { section: "General", items: [] };
      ovItems.unshift(generalSec);
    }

    generalSec.items = generalSec.items || [];
    let existingIds = new Set(generalSec.items.map(i => i.overlay_id));
    let maxOrder = generalSec.items.reduce((max, i) => Math.max(max, i.sort_order || 0), 8);

    const extraCaptions = [
      { overlay_id: "caption:quote", source: "local", caption: { type: "quote" }, sort_order: maxOrder + 1 },
      { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" }, sort_order: maxOrder + 2 },
      { overlay_id: "caption:poll", source: "local", caption: { type: "poll" }, sort_order: maxOrder + 3 }
    ];

    extraCaptions.forEach(cap => {
      if (!existingIds.has(cap.overlay_id)) generalSec.items.push(cap);
    });

    entries["overlay_items"] = JSON.stringify(ovItems);
    rcData.state = "UPDATE";
    rcData.templateVersion = String(Date.now());

    let headers = Object.assign({}, $response.headers);
    delete headers["etag"];
    delete headers["ETag"];
    delete headers["x-firebase-etag"];
    headers["Content-Type"] = "application/json; charset=utf-8";

    $done({ headers: headers, body: JSON.stringify(rcData) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
