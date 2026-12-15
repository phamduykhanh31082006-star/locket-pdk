let body = $response.body;
if (body && body.trim().startsWith("{")) {
  try {
    let rcData = JSON.parse(body);
    let entries = rcData.entries || {};
    rcData.entries = entries;

    entries["overlay_navigator_enabled"] = "true";
    entries["beta_features_enabled"] = "true";
    entries["calendar_rewind_enabled"] = "true";
    entries["moment_views_enabled"] = "true";
    entries["notify_moment_views"] = "true";
    entries["reply_moment_photo_enabled"] = "true";
    entries["camera_styles_premium"] = "[]";
    entries["live_photos"] = '{"capture":true,"viewing":true,"catch_up":true,"duration":30,"max_duration":30}';

    // Bộ key mở khóa quay video 30 giây trên Locket iOS
    entries["video_max_duration"] = "30";
    entries["max_video_duration"] = "30";
    entries["max_video_duration_seconds"] = "30";
    entries["video_duration_seconds"] = "30";
    entries["recording_max_duration"] = "30";
    entries["gold_video_max_duration"] = "30";
    entries["locket_gold_video_duration"] = "30";
    entries["video_duration_limit"] = "30";
    entries["max_recording_duration"] = "30";
    entries["live_photo_video_duration"] = "30";
    entries["enable_long_video"] = "true";
    entries["gold_video_enabled"] = "true";
    entries["video_recording_enabled"] = "true";
    entries["camera_config"] = JSON.stringify({
      max_video_duration: 30,
      video_max_duration: 30,
      gold_max_video_duration: 30,
      enable_long_video: true
    });
    entries["video_config"] = JSON.stringify({
      max_duration: 30,
      gold_max_duration: 30,
      enabled: true
    });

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
      try { ovItems = JSON.parse(entries["overlay_items"]); } catch (e) { ovItems = []; }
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
