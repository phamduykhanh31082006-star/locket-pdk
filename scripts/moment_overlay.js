const CUSTOM_CATEGORIES = [
  {
    "id": "pdk_gaming",
    "title": "🎮 Gaming VIP"
  },
  {
    "id": "pdk_ca_khia",
    "title": "PDK KHÔNG NGÁN AI"
  },
  {
    "id": "pdk_football",
    "title": "PDK FOOTBALL"
  },
  {
    "id": "pdk_checkin",
    "title": "🏝️ CHECK-IN DU LỊCH VIỆT NAM"
  },
  {
    "id": "pdk_ai_status",
    "title": "🤖 AI Detect & Radar Trạng Thái"
  },
  {
    "id": "pdk_tiktok",
    "title": "🎵 Trend TikTok & Meme"
  },
  {
    "id": "pdk_love_bond",
    "title": "💕 Tình Bạn & Tình Yêu Son Sắt"
  },
  {
    "id": "pdk_verify",
    "title": "✅ Locket Xác Nhận"
  },
  {
    "id": "pdk_roast",
    "title": "🤭 Cà Khịa Bạn Thân"
  },
  {
    "id": "pdk_selfie",
    "title": "📸 Selfie & OOTD"
  },
  {
    "id": "pdk_photobooth",
    "title": "🎞️ Photobooth"
  },
  {
    "id": "pdk_love",
    "title": "🫶 Nói Với Người Yêu"
  },
  {
    "id": "pdk_ping",
    "title": "💌 Nhắc Người Ta Gửi Ảnh Lại"
  },
  {
    "id": "pdk_mood",
    "title": "🌧️ Tâm Trạng & Trời Mưa"
  },
  {
    "id": "pdk_food",
    "title": "🍜 Ăn Uống & Cà Phê"
  },
  {
    "id": "pdk_review",
    "title": "⭐ Review Chấm Điểm"
  },
  {
    "id": "pdk_student",
    "title": "🎓 Sinh Viên & Deadline"
  },
  {
    "id": "pdk_night",
    "title": "🌙 Đêm Muộn"
  },
  {
    "id": "pdk_trip",
    "title": "🛵 Đi Chơi & Ngẫu Hứng"
  },
  {
    "id": "pdk_streak",
    "title": "🔥 Giữ Streak & Điểm Danh"
  }
];

const CUSTOM_OVERLAYS = [
  {
    "alt_text": "Phạm Duy Khánh",
    "category": "pdk_vip",
    "data": {
      "type": "static_content",
      "text": "✨ Phạm Duy Khánh khoapp.click",
      "text_color": "#1A1A1A",
      "background": {
        "colors": [
          "#F6D365",
          "#FDA085"
        ]
      },
      "icon": {
        "data": "👑",
        "type": "emoji"
      },
      "max_lines": 2
    },
    "overlay_id": "caption:pdk_vip_badge",
    "overlay_type": "caption",
    "sort_order": 1
  },
  {
    "alt_text": "khoapp.click",
    "category": "pdk_vip",
    "data": {
      "type": "static_content",
      "text": "Mua hàng: khoapp.click",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#111827",
          "#B45309"
        ]
      },
      "icon": {
        "data": "🛒",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_vip_shop",
    "overlay_type": "caption",
    "sort_order": 2
  },
  {
    "alt_text": "Boss cuối",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "Boss cuối 👑",
      "text_color": "#FDE047",
      "background": {
        "colors": [
          "#7F1D1D",
          "#DC2626"
        ]
      },
      "icon": {
        "data": "🔥",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_0",
    "overlay_type": "caption",
    "sort_order": 50
  },
  {
    "alt_text": "Bá Chủ Giang Hồ",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "Bá Chủ Giang Hồ ❄️",
      "text_color": "#E0F2FE",
      "background": {
        "colors": [
          "#0C4A6E",
          "#0284C7"
        ]
      },
      "icon": {
        "data": "🐉",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_1",
    "overlay_type": "caption",
    "sort_order": 51
  },
  {
    "alt_text": "FREE FIRE",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "FREE FIRE 🎯",
      "text_color": "#FEF08A",
      "background": {
        "colors": [
          "#78350F",
          "#D97706"
        ]
      },
      "icon": {
        "data": "🔥",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_2",
    "overlay_type": "caption",
    "sort_order": 52
  },
  {
    "alt_text": "LIÊN QUÂN",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "LIÊN QUÂN 💎",
      "text_color": "#F3E8FF",
      "background": {
        "colors": [
          "#3B0764",
          "#7E22CE"
        ]
      },
      "icon": {
        "data": "⚔️",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_3",
    "overlay_type": "caption",
    "sort_order": 53
  },
  {
    "alt_text": "PUBG MOBILE",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "PUBG MOBILE 🪂",
      "text_color": "#FEF9C3",
      "background": {
        "colors": [
          "#3F3F46",
          "#A16207"
        ]
      },
      "icon": {
        "data": "🪖",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_4",
    "overlay_type": "caption",
    "sort_order": 54
  },
  {
    "alt_text": "LIÊN MINH HUYỀN THOẠI",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "LIÊN MINH HUYỀN THOẠI ⚡",
      "text_color": "#BAE6FD",
      "background": {
        "colors": [
          "#1E3A8A",
          "#0369A1"
        ]
      },
      "icon": {
        "data": "🏆",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_5",
    "overlay_type": "caption",
    "sort_order": 55
  },
  {
    "alt_text": "VALORANT",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "VALORANT 🩸",
      "text_color": "#FFE4E6",
      "background": {
        "colors": [
          "#881337",
          "#E11D48"
        ]
      },
      "icon": {
        "data": "🎯",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_6",
    "overlay_type": "caption",
    "sort_order": 56
  },
  {
    "alt_text": "FC ONLINE",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "FC ONLINE 🏟️",
      "text_color": "#ECFDF5",
      "background": {
        "colors": [
          "#064E3B",
          "#10B981"
        ]
      },
      "icon": {
        "data": "⚽",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_7",
    "overlay_type": "caption",
    "sort_order": 57
  },
  {
    "alt_text": "GENSHIN IMPACT",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "GENSHIN IMPACT 🌌",
      "text_color": "#E0E7FF",
      "background": {
        "colors": [
          "#1E1B4B",
          "#4338CA"
        ]
      },
      "icon": {
        "data": "✨",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_8",
    "overlay_type": "caption",
    "sort_order": 58
  },
  {
    "alt_text": "HONKAI: STAR RAIL",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "HONKAI: STAR RAIL 🌠",
      "text_color": "#EDE9FE",
      "background": {
        "colors": [
          "#311042",
          "#6D28D9"
        ]
      },
      "icon": {
        "data": "🚂",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_9",
    "overlay_type": "caption",
    "sort_order": 59
  },
  {
    "alt_text": "MINECRAFT",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "MINECRAFT 🟩",
      "text_color": "#DCFCE7",
      "background": {
        "colors": [
          "#14532D",
          "#16A34A"
        ]
      },
      "icon": {
        "data": "⛏️",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_10",
    "overlay_type": "caption",
    "sort_order": 60
  },
  {
    "alt_text": "ROBLOX",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "ROBLOX 🎮",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#991B1B",
          "#EF4444"
        ]
      },
      "icon": {
        "data": "🟥",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_11",
    "overlay_type": "caption",
    "sort_order": 61
  },
  {
    "alt_text": "Game thủ",
    "category": "pdk_gaming",
    "data": {
      "type": "static_content",
      "text": "Game thủ 💜",
      "text_color": "#F5D0FE",
      "background": {
        "colors": [
          "#4C1D95",
          "#9333EA"
        ]
      },
      "icon": {
        "data": "🎮",
        "type": "emoji"
      },
      "max_lines": 1
    },
    "overlay_id": "caption:pdk_gaming_12",
    "overlay_type": "caption",
    "sort_order": 62
  },
  {
    "alt_text": "Mồm thì bảo nghèo, thấy đồ ăn là đại gia.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Mồm thì bảo nghèo, thấy đồ ăn là đại gia.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7F1D1D",
          "#DC2626"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_0",
    "overlay_type": "caption",
    "sort_order": 100
  },
  {
    "alt_text": "Tôi không hỗn, tôi chỉ nói chuyện không qua kiểm duyệt.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không hỗn, tôi chỉ nói chuyện không qua kiểm duyệt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#52525B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤡",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_1",
    "overlay_type": "caption",
    "sort_order": 101
  },
  {
    "alt_text": "Đẹp trai thì chưa chắc, nhưng đẹp tính thì không.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Đẹp trai thì chưa chắc, nhưng đẹp tính thì không.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E3A8A",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😎",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_2",
    "overlay_type": "caption",
    "sort_order": 102
  },
  {
    "alt_text": "Não không thiếu, chỉ là lười cấp quyền truy cập.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Não không thiếu, chỉ là lười cấp quyền truy cập.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#581C87",
          "#9333EA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧠",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_3",
    "overlay_type": "caption",
    "sort_order": 103
  },
  {
    "alt_text": "Đừng nhìn tôi bằng ánh mắt ấy, tôi ngại cười lắm.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Đừng nhìn tôi bằng ánh mắt ấy, tôi ngại cười lắm.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9A3412",
          "#EA580C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🙄",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_4",
    "overlay_type": "caption",
    "sort_order": 104
  },
  {
    "alt_text": "Tôi sống rất tình cảm, nhưng tình cảm không miễn phí.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi sống rất tình cảm, nhưng tình cảm không miễn phí.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#064E3B",
          "#059669"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💰",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_5",
    "overlay_type": "caption",
    "sort_order": 105
  },
  {
    "alt_text": "Không phải tôi chảnh, tại bạn chưa đủ nội dung để tôi quan tâm.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Không phải tôi chảnh, tại bạn chưa đủ nội dung để tôi quan tâm.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#831843",
          "#DB2777"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💅",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_6",
    "overlay_type": "caption",
    "sort_order": 106
  },
  {
    "alt_text": "Tôi không khó tính, tôi chỉ có tiêu chuẩn và bạn chưa đạt.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không khó tính, tôi chỉ có tiêu chuẩn và bạn chưa đạt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#713F12",
          "#CA8A04"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_7",
    "overlay_type": "caption",
    "sort_order": 107
  },
  {
    "alt_text": "Nói ít thôi, nhan sắc đang cần được tập trung.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Nói ít thôi, nhan sắc đang cần được tập trung.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#312E81",
          "#6366F1"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪞",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_8",
    "overlay_type": "caption",
    "sort_order": 108
  },
  {
    "alt_text": "Tôi không sân si, tôi chỉ cập nhật tình hình đối thủ.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không sân si, tôi chỉ cập nhật tình hình đối thủ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#164E63",
          "#0891B2"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👀",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_9",
    "overlay_type": "caption",
    "sort_order": 109
  },
  {
    "alt_text": "Đừng dạy tôi cách sống, tôi còn chưa sống đúng ý mình.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Đừng dạy tôi cách sống, tôi còn chưa sống đúng ý mình.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#27272A",
          "#71717A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🗿",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_10",
    "overlay_type": "caption",
    "sort_order": 110
  },
  {
    "alt_text": "Miệng nói không quan tâm, tay vẫn vào xem cho đủ bộ.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Miệng nói không quan tâm, tay vẫn vào xem cho đủ bộ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1F2937",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📱",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_11",
    "overlay_type": "caption",
    "sort_order": 111
  },
  {
    "alt_text": "Tôi không vô tri, tôi chỉ không muốn tri thức với bạn.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không vô tri, tôi chỉ không muốn tri thức với bạn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤨",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_12",
    "overlay_type": "caption",
    "sort_order": 112
  },
  {
    "alt_text": "Bạn cứ tỏa sáng, tôi đứng đây che nắng.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Bạn cứ tỏa sáng, tôi đứng đây che nắng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#92400E",
          "#F59E0B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☀️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_13",
    "overlay_type": "caption",
    "sort_order": 113
  },
  {
    "alt_text": "Không ai hoàn hảo, nhưng tôi cũng gần gần.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Không ai hoàn hảo, nhưng tôi cũng gần gần.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#701A75",
          "#C026D3"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😏",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_14",
    "overlay_type": "caption",
    "sort_order": 114
  },
  {
    "alt_text": "Tôi hiền lắm, miễn là bạn đừng thử giới hạn.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi hiền lắm, miễn là bạn đừng thử giới hạn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#14532D",
          "#16A34A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🐍",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_15",
    "overlay_type": "caption",
    "sort_order": 115
  },
  {
    "alt_text": "Đừng tưởng tôi im là tôi không biết. Tôi đang lười nói.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Đừng tưởng tôi im là tôi không biết. Tôi đang lười nói.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#334155",
          "#64748B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤫",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_16",
    "overlay_type": "caption",
    "sort_order": 116
  },
  {
    "alt_text": "Tôi không thích hơn thua, nhưng thua thì hơi khó chịu.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không thích hơn thua, nhưng thua thì hơi khó chịu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#B45309"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏆",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_17",
    "overlay_type": "caption",
    "sort_order": 117
  },
  {
    "alt_text": "Sống phải có tâm, còn có não thì tùy hôm.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Sống phải có tâm, còn có não thì tùy hôm.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4C1D95",
          "#7C3AED"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧠",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_18",
    "overlay_type": "caption",
    "sort_order": 118
  },
  {
    "alt_text": "Tôi không phải lựa chọn tốt nhất, nhưng chắc chắn là lựa chọn khó quên.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không phải lựa chọn tốt nhất, nhưng chắc chắn là lựa chọn khó quên.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7F1D1D",
          "#991B1B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😈",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_19",
    "overlay_type": "caption",
    "sort_order": 119
  },
  {
    "alt_text": "Đừng hỏi sao tôi lạnh lùng, tại bạn chưa đủ tiền điện.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Đừng hỏi sao tôi lạnh lùng, tại bạn chưa đủ tiền điện.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#075985",
          "#0EA5E9"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥶",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_20",
    "overlay_type": "caption",
    "sort_order": 120
  },
  {
    "alt_text": "Tính tôi hơi thẳng, cong quá sợ thành người khác.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tính tôi hơi thẳng, cong quá sợ thành người khác.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#475569"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📏",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_21",
    "overlay_type": "caption",
    "sort_order": 121
  },
  {
    "alt_text": "Bạn nói tiếp đi, tôi đang giả vờ lắng nghe.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Bạn nói tiếp đi, tôi đang giả vờ lắng nghe.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#581C87",
          "#A855F7"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎧",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_22",
    "overlay_type": "caption",
    "sort_order": 122
  },
  {
    "alt_text": "Tôi không nhiều chuyện, tôi chỉ có hệ thống thông tin tốt.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không nhiều chuyện, tôi chỉ có hệ thống thông tin tốt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7C2D12",
          "#C2410C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📰",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_23",
    "overlay_type": "caption",
    "sort_order": 123
  },
  {
    "alt_text": "Đời đã vả nhiều rồi, giờ đến lượt tôi vả visual.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Đời đã vả nhiều rồi, giờ đến lượt tôi vả visual.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_24",
    "overlay_type": "caption",
    "sort_order": 124
  },
  {
    "alt_text": "Không cần ai chống lưng, tôi tựa vào cái ví rỗng.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Không cần ai chống lưng, tôi tựa vào cái ví rỗng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#6B7280"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😭",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_25",
    "overlay_type": "caption",
    "sort_order": 125
  },
  {
    "alt_text": "Tôi không lười, tôi đang tiết kiệm năng lượng cho việc vô ích.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không lười, tôi đang tiết kiệm năng lượng cho việc vô ích.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#14532D",
          "#15803D"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_26",
    "overlay_type": "caption",
    "sort_order": 126
  },
  {
    "alt_text": "Thấy tôi dễ thương thì nói, đừng đứng đó suy nghĩ.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Thấy tôi dễ thương thì nói, đừng đứng đó suy nghĩ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#166534",
          "#4D7C0F"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🐸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_27",
    "overlay_type": "caption",
    "sort_order": 127
  },
  {
    "alt_text": "Tôi không toxic, tôi chỉ có độc quyền gây khó chịu.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Tôi không toxic, tôi chỉ có độc quyền gây khó chịu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#3F3F46"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☠️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_28",
    "overlay_type": "caption",
    "sort_order": 128
  },
  {
    "alt_text": "Xin lỗi vì đã quá nổi bật trong một ngày bình thường của bạn.",
    "category": "pdk_ca_khia",
    "data": {
      "type": "static_content",
      "text": "Xin lỗi vì đã quá nổi bật trong một ngày bình thường của bạn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4A044E",
          "#A21CAF"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "✨",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ca_khia_29",
    "overlay_type": "caption",
    "sort_order": 129
  },
  {
    "alt_text": "NAY VÀO ĐÁ CHÍNH NHÉ",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "NAY VÀO ĐÁ CHÍNH NHÉ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#064E3B",
          "#16A34A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⚽",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_0",
    "overlay_type": "caption",
    "sort_order": 130
  },
  {
    "alt_text": "MAI DỰ BỊ EM NHÉ",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "MAI DỰ BỊ EM NHÉ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#111827",
          "#374151"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_1",
    "overlay_type": "caption",
    "sort_order": 131
  },
  {
    "alt_text": "NAY DỰ BỊ EM NHÉ",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "NAY DỰ BỊ EM NHÉ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E3A8A",
          "#2563EB"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥶",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_2",
    "overlay_type": "caption",
    "sort_order": 132
  },
  {
    "alt_text": "PHA NÀY PHẢN LƯỚI NHÀ RỒI",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "PHA NÀY PHẢN LƯỚI NHÀ RỒI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7F1D1D",
          "#DC2626"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥅",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_3",
    "overlay_type": "caption",
    "sort_order": 133
  },
  {
    "alt_text": "SÚT CÒN TRƯỢT",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "SÚT CÒN TRƯỢT",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⚽",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_4",
    "overlay_type": "caption",
    "sort_order": 134
  },
  {
    "alt_text": "CHO EM XIN SUẤT ĐÁ CHÍNH",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "CHO EM XIN SUẤT ĐÁ CHÍNH",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#713F12",
          "#CA8A04"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏆",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_5",
    "overlay_type": "caption",
    "sort_order": 135
  },
  {
    "alt_text": "PHA NÀY GHI BÀN RỒI",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "PHA NÀY GHI BÀN RỒI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#14532D",
          "#22C55E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔥",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_6",
    "overlay_type": "caption",
    "sort_order": 136
  },
  {
    "alt_text": "KIẾN TẠO CHO ĐỘI BẠN À?",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "KIẾN TẠO CHO ĐỘI BẠN À?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#581C87",
          "#9333EA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤡",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_7",
    "overlay_type": "caption",
    "sort_order": 137
  },
  {
    "alt_text": "ĐÁ THẾ NÀY THÌ XUỐNG HẠNG",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "ĐÁ THẾ NÀY THÌ XUỐNG HẠNG",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#450A0A",
          "#991B1B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📉",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_8",
    "overlay_type": "caption",
    "sort_order": 138
  },
  {
    "alt_text": "BAN HUẤN LUYỆN ĐANG THẤT VỌNG",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "BAN HUẤN LUYỆN ĐANG THẤT VỌNG",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#27272A",
          "#52525B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_9",
    "overlay_type": "caption",
    "sort_order": 139
  },
  {
    "alt_text": "EM NÀY CHƯA ĐỦ TRÌNH",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "EM NÀY CHƯA ĐỦ TRÌNH",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#164E63",
          "#0891B2"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧐",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_10",
    "overlay_type": "caption",
    "sort_order": 140
  },
  {
    "alt_text": "CHO VÀO SÂN THỬ VIỆC",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "CHO VÀO SÂN THỬ VIỆC",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#475569"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎽",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_11",
    "overlay_type": "caption",
    "sort_order": 141
  },
  {
    "alt_text": "VỪA VÀO SÂN ĐÃ BÁO",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "VỪA VÀO SÂN ĐÃ BÁO",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7F1D1D",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🚨",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_12",
    "overlay_type": "caption",
    "sort_order": 142
  },
  {
    "alt_text": "CHECK VAR LẠI ĐI EM",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "CHECK VAR LẠI ĐI EM",
      "text_color": "#FACC15",
      "background": {
        "colors": [
          "#111827",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📺",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_13",
    "overlay_type": "caption",
    "sort_order": 143
  },
  {
    "alt_text": "THẺ ĐỎ, MỜI RA SÂN",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "THẺ ĐỎ, MỜI RA SÂN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7F1D1D",
          "#B91C1C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🟥",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_14",
    "overlay_type": "caption",
    "sort_order": 144
  },
  {
    "alt_text": "HẾT SUẤT ĐÁ CHÍNH RỒI",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "HẾT SUẤT ĐÁ CHÍNH RỒI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#312E81",
          "#4F46E5"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_15",
    "overlay_type": "caption",
    "sort_order": 145
  },
  {
    "alt_text": "ĐỘI KHÁC CÓ NHẬN KHÔNG?",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "ĐỘI KHÁC CÓ NHẬN KHÔNG?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#B45309"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😂",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_16",
    "overlay_type": "caption",
    "sort_order": 146
  },
  {
    "alt_text": "XIN PHÉP THAY NGƯỜI",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "XIN PHÉP THAY NGƯỜI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#134E4A",
          "#0F766E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔄",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_17",
    "overlay_type": "caption",
    "sort_order": 147
  },
  {
    "alt_text": "ĐÁ GIAO HỮU MÀ CĂNG THẾ",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "ĐÁ GIAO HỮU MÀ CĂNG THẾ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E40AF",
          "#60A5FA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😎",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_18",
    "overlay_type": "caption",
    "sort_order": 148
  },
  {
    "alt_text": "CHO XUỐNG ĐỘI TRẺ RÈN LUYỆN",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "CHO XUỐNG ĐỘI TRẺ RÈN LUYỆN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#581C87",
          "#7C3AED"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👶",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_19",
    "overlay_type": "caption",
    "sort_order": 149
  },
  {
    "alt_text": "TRẬN NÀY EM ĐÁ HƠI TỐI",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "TRẬN NÀY EM ĐÁ HƠI TỐI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#3F3F46"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_20",
    "overlay_type": "caption",
    "sort_order": 150
  },
  {
    "alt_text": "HẾT HỢP ĐỒNG, KHÔNG GIA HẠN",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "HẾT HỢP ĐỒNG, KHÔNG GIA HẠN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#713F12",
          "#92400E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📄",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_21",
    "overlay_type": "caption",
    "sort_order": 151
  },
  {
    "alt_text": "ĐỀ NGHỊ NGỒI NGOÀI QUAN SÁT",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "ĐỀ NGHỊ NGỒI NGOÀI QUAN SÁT",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#334155",
          "#64748B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍿",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_22",
    "overlay_type": "caption",
    "sort_order": 152
  },
  {
    "alt_text": "CÓ MẶT NHƯNG KHÔNG CÓ ĐÓNG GÓP",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "CÓ MẶT NHƯNG KHÔNG CÓ ĐÓNG GÓP",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#3F3F46",
          "#71717A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🗿",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_23",
    "overlay_type": "caption",
    "sort_order": 153
  },
  {
    "alt_text": "LÊN TUYỂN NGAY, KHÔNG PHẢI NGHĨ",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "LÊN TUYỂN NGAY, KHÔNG PHẢI NGHĨ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#991B1B",
          "#DC2626"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🇻🇳",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_24",
    "overlay_type": "caption",
    "sort_order": 154
  },
  {
    "alt_text": "PHA NÀY ĐỈNH CAO THẾ GIỚI",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "PHA NÀY ĐỈNH CAO THẾ GIỚI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#713F12",
          "#EAB308"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_25",
    "overlay_type": "caption",
    "sort_order": 155
  },
  {
    "alt_text": "ĐÁ LẤY MỒ HÔI THÔI MÀ",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "ĐÁ LẤY MỒ HÔI THÔI MÀ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#064E3B",
          "#0F766E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😏",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_26",
    "overlay_type": "caption",
    "sort_order": 156
  },
  {
    "alt_text": "HẾT 90 PHÚT, KHÔNG CỨU ĐƯỢC",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "HẾT 90 PHÚT, KHÔNG CỨU ĐƯỢC",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#172554",
          "#1D4ED8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⏱️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_27",
    "overlay_type": "caption",
    "sort_order": 157
  },
  {
    "alt_text": "TRẬN SAU KHÔNG CẦN TRIỆU TẬP",
    "category": "pdk_football",
    "data": {
      "type": "static_content",
      "text": "TRẬN SAU KHÔNG CẦN TRIỆU TẬP",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#450A0A",
          "#7F1D1D"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📢",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_football_28",
    "overlay_type": "caption",
    "sort_order": 158
  },
  {
    "alt_text": "HƯNG YÊN BỐ CHẤT",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "HƯNG YÊN BỐ CHẤT",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#991B1B",
          "#E11D48"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😎",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_0",
    "overlay_type": "caption",
    "sort_order": 159
  },
  {
    "alt_text": "ĐẢO PHÚ QUÝ",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "ĐẢO PHÚ QUÝ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1A94B8",
          "#38C6D9"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌊",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_1",
    "overlay_type": "caption",
    "sort_order": 160
  },
  {
    "alt_text": "ĐÀ LẠT MỘNG MƠ",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "ĐÀ LẠT MỘNG MƠ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#2E6B4E",
          "#4A9E75"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌲",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_2",
    "overlay_type": "caption",
    "sort_order": 161
  },
  {
    "alt_text": "SA PA TRONG SƯƠNG",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "SA PA TRONG SƯƠNG",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#3A7B82",
          "#5BB5A2"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏔️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_3",
    "overlay_type": "caption",
    "sort_order": 162
  },
  {
    "alt_text": "HÀ NỘI 36 PHỐ PHƯỜNG",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "HÀ NỘI 36 PHỐ PHƯỜNG",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#8E0E3F",
          "#3B185F"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏮",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_4",
    "overlay_type": "caption",
    "sort_order": 163
  },
  {
    "alt_text": "VỊNH HẠ LONG",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "VỊNH HẠ LONG",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#075985",
          "#0EA5E9"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🚢",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_5",
    "overlay_type": "caption",
    "sort_order": 164
  },
  {
    "alt_text": "HÀ GIANG MÙA HOA",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "HÀ GIANG MÙA HOA",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7C2D5B",
          "#DB6B9A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_6",
    "overlay_type": "caption",
    "sort_order": 165
  },
  {
    "alt_text": "NINH BÌNH NON NƯỚC",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "NINH BÌNH NON NƯỚC",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#166534",
          "#4ADE80"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⛰️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_7",
    "overlay_type": "caption",
    "sort_order": 166
  },
  {
    "alt_text": "MÙ CANG CHẢI MÙA LÚA",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "MÙ CANG CHẢI MÙA LÚA",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#92400E",
          "#EAB308"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌾",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_8",
    "overlay_type": "caption",
    "sort_order": 167
  },
  {
    "alt_text": "TAM ĐẢO SĂN MÂY",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "TAM ĐẢO SĂN MÂY",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#475569",
          "#94A3B8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☁️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_9",
    "overlay_type": "caption",
    "sort_order": 168
  },
  {
    "alt_text": "CAO BẰNG THÁC BẢN GIỐC",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "CAO BẰNG THÁC BẢN GIỐC",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#065F46",
          "#34D399"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💦",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_10",
    "overlay_type": "caption",
    "sort_order": 169
  },
  {
    "alt_text": "MỘC CHÂU MÙA HOA",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "MỘC CHÂU MÙA HOA",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#3F6212",
          "#A3E635"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌼",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_11",
    "overlay_type": "caption",
    "sort_order": 170
  },
  {
    "alt_text": "PHỐ CỔ HỘI AN",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "PHỐ CỔ HỘI AN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#D9822B",
          "#F2A93B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "✨",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_12",
    "overlay_type": "caption",
    "sort_order": 171
  },
  {
    "alt_text": "ĐÀ NẴNG THÀNH PHỐ BIỂN",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "ĐÀ NẴNG THÀNH PHỐ BIỂN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0066CC",
          "#00A8E8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌉",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_13",
    "overlay_type": "caption",
    "sort_order": 172
  },
  {
    "alt_text": "NHA TRANG BIỂN GỌI",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "NHA TRANG BIỂN GỌI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#008080",
          "#20B2AA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏖️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_14",
    "overlay_type": "caption",
    "sort_order": 173
  },
  {
    "alt_text": "HUẾ MỘNG MƠ",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "HUẾ MỘNG MƠ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#6D28D9",
          "#A78BFA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏯",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_15",
    "overlay_type": "caption",
    "sort_order": 174
  },
  {
    "alt_text": "Eo GIÓ QUY NHƠN",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "Eo GIÓ QUY NHƠN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0369A1",
          "#38BDF8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌬️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_16",
    "overlay_type": "caption",
    "sort_order": 175
  },
  {
    "alt_text": "KỲ CO BIỂN XANH",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "KỲ CO BIỂN XANH",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#2DD4BF"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🐚",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_17",
    "overlay_type": "caption",
    "sort_order": 176
  },
  {
    "alt_text": "PHÚ YÊN HOA VÀNG CỎ XANH",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "PHÚ YÊN HOA VÀNG CỎ XANH",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#A16207",
          "#FACC15"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌻",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_18",
    "overlay_type": "caption",
    "sort_order": 177
  },
  {
    "alt_text": "MŨI NÉ ĐỒI CÁT",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "MŨI NÉ ĐỒI CÁT",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#C2410C",
          "#FB923C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏜️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_19",
    "overlay_type": "caption",
    "sort_order": 178
  },
  {
    "alt_text": "BÀ NÀ HILLS",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "BÀ NÀ HILLS",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4338CA",
          "#818CF8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏰",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_20",
    "overlay_type": "caption",
    "sort_order": 179
  },
  {
    "alt_text": "LÝ SƠN ĐẢO TỎI",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "LÝ SƠN ĐẢO TỎI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#155E75",
          "#22D3EE"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_21",
    "overlay_type": "caption",
    "sort_order": 180
  },
  {
    "alt_text": "BUÔN MA THUỘT PHỐ NÚI",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "BUÔN MA THUỘT PHỐ NÚI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#B45309"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☕",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_22",
    "overlay_type": "caption",
    "sort_order": 181
  },
  {
    "alt_text": "MĂNG ĐEN CHILL CHILL",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "MĂNG ĐEN CHILL CHILL",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#14532D",
          "#4ADE80"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌲",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_23",
    "overlay_type": "caption",
    "sort_order": 182
  },
  {
    "alt_text": "TÀ ĐÙNG VỊNH HẠ LONG TÂY NGUYÊN",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "TÀ ĐÙNG VỊNH HẠ LONG TÂY NGUYÊN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#164E63",
          "#0891B2"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⛵",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_24",
    "overlay_type": "caption",
    "sort_order": 183
  },
  {
    "alt_text": "SÀI GÒN HOA LỆ",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "SÀI GÒN HOA LỆ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#D93848",
          "#E85D75"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏙️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_25",
    "overlay_type": "caption",
    "sort_order": 184
  },
  {
    "alt_text": "PHÚ QUỐC ĐẢO NGỌC",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "PHÚ QUỐC ĐẢO NGỌC",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0284C7",
          "#67E8F9"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏝️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_26",
    "overlay_type": "caption",
    "sort_order": 185
  },
  {
    "alt_text": "CÔN ĐẢO BÌNH YÊN",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "CÔN ĐẢO BÌNH YÊN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#F472B6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌅",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_27",
    "overlay_type": "caption",
    "sort_order": 186
  },
  {
    "alt_text": "VŨNG TÀU BIỂN GỌI",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "VŨNG TÀU BIỂN GỌI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1D4ED8",
          "#60A5FA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⛱️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_28",
    "overlay_type": "caption",
    "sort_order": 187
  },
  {
    "alt_text": "CẦN THƠ BẾN NINH KIỀU",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "CẦN THƠ BẾN NINH KIỀU",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#34D399"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛶",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_29",
    "overlay_type": "caption",
    "sort_order": 188
  },
  {
    "alt_text": "AN GIANG RỪNG TRÀM TRÀ SƯ",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "AN GIANG RỪNG TRÀM TRÀ SƯ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#166534",
          "#86EFAC"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🦆",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_30",
    "overlay_type": "caption",
    "sort_order": 189
  },
  {
    "alt_text": "ĐỒNG THÁP MÙA SEN",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "ĐỒNG THÁP MÙA SEN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#F9A8D4"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪷",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_31",
    "overlay_type": "caption",
    "sort_order": 190
  },
  {
    "alt_text": "BẾN TRE XỨ DỪA",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "BẾN TRE XỨ DỪA",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#3F6212",
          "#84CC16"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥥",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_32",
    "overlay_type": "caption",
    "sort_order": 191
  },
  {
    "alt_text": "CÀ MAU ĐẤT MŨI",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "CÀ MAU ĐẤT MŨI",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9A3412",
          "#FB923C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧭",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_33",
    "overlay_type": "caption",
    "sort_order": 192
  },
  {
    "alt_text": "TÂY NINH NÚI BÀ ĐEN",
    "category": "pdk_checkin",
    "data": {
      "type": "static_content",
      "text": "TÂY NINH NÚI BÀ ĐEN",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4C1D95",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🚠",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_checkin_34",
    "overlay_type": "caption",
    "sort_order": 193
  },
  {
    "alt_text": "AI Mood: Hôm nay quá chill",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "AI Mood: Hôm nay quá chill ☕",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4B4E8A",
          "#6C72CB"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "✨",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_0",
    "overlay_type": "caption",
    "sort_order": 194
  },
  {
    "alt_text": "AI Detect: 100% Đẹp trai/Xinh",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "AI Detect: 100% Đẹp trai/Xinh",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B84A62",
          "#E06D85"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💘",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_1",
    "overlay_type": "caption",
    "sort_order": 195
  },
  {
    "alt_text": "Radar: Đang bận kiếm tiền",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "Radar: Đang bận kiếm tiền",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#136A53",
          "#26A67B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_2",
    "overlay_type": "caption",
    "sort_order": 196
  },
  {
    "alt_text": "Cảnh báo: Pin còn 1%",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "Cảnh báo: Pin còn 1% 🪫",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B81D24",
          "#E52D27"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪫",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_3",
    "overlay_type": "caption",
    "sort_order": 197
  },
  {
    "alt_text": "Offline để hồi sinh",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "Offline để hồi sinh 🔋",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1D4ED8",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_4",
    "overlay_type": "caption",
    "sort_order": 198
  },
  {
    "alt_text": "Nhiệm vụ hôm nay: Nằm im",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "Nhiệm vụ hôm nay: Nằm im 🛏️",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#3F3F46"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛏️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_5",
    "overlay_type": "caption",
    "sort_order": 199
  },
  {
    "alt_text": "2:00 AM thoughts",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "2:00 AM thoughts 🌙",
      "text_color": "#E2E8F0",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌙",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_6",
    "overlay_type": "caption",
    "sort_order": 200
  },
  {
    "alt_text": "Kiểm tra nhân phẩm",
    "category": "pdk_ai_status",
    "data": {
      "type": "static_content",
      "text": "Kiểm tra nhân phẩm",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7E22CE",
          "#A855F7"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎲",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ai_status_7",
    "overlay_type": "caption",
    "sort_order": 201
  },
  {
    "alt_text": "ủa alo..alo?",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "ủa alo..alo?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1F2937",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📞",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_0",
    "overlay_type": "caption",
    "sort_order": 202
  },
  {
    "alt_text": "Hồi chiều trời mưa…",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Hồi chiều trời mưa… ☔",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#2C3E50",
          "#4CA1AF"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌧️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_1",
    "overlay_type": "caption",
    "sort_order": 203
  },
  {
    "alt_text": "Chan bố mày đê…",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Chan bố mày đê…",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#D97706",
          "#F59E0B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍜",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_2",
    "overlay_type": "caption",
    "sort_order": 204
  },
  {
    "alt_text": "Cũng ra gì phết",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Cũng ra gì phết",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#16A34A",
          "#22C55E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "✅",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_3",
    "overlay_type": "caption",
    "sort_order": 205
  },
  {
    "alt_text": "Ghê chưa ghê chưa",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Ghê chưa ghê chưa",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#CA8A04",
          "#EAB308"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😏",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_4",
    "overlay_type": "caption",
    "sort_order": 206
  },
  {
    "alt_text": "Nó phải gọi là...",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Nó phải gọi là...",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0284C7",
          "#38BDF8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔥",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_5",
    "overlay_type": "caption",
    "sort_order": 207
  },
  {
    "alt_text": "Này là hết cứu",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Này là hết cứu",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#52525B",
          "#71717A"
        ]
      },
      "max_lines": 2
    },
    "overlay_id": "caption:pdk_tiktok_6",
    "overlay_type": "caption",
    "sort_order": 208
  },
  {
    "alt_text": "Không đùa được đâu",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Không đùa được đâu",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7E22CE",
          "#9333EA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "❌",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_7",
    "overlay_type": "caption",
    "sort_order": 209
  },
  {
    "alt_text": "Này thì chịu",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Này thì chịu",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#334155",
          "#475569"
        ]
      },
      "max_lines": 2
    },
    "overlay_id": "caption:pdk_tiktok_8",
    "overlay_type": "caption",
    "sort_order": 210
  },
  {
    "alt_text": "Như nào cơ ?",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Như nào cơ ?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9333EA",
          "#C084FC"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "❓",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_9",
    "overlay_type": "caption",
    "sort_order": 211
  },
  {
    "alt_text": "Xin vĩnh biệt cụ",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Xin vĩnh biệt cụ",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#27272A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🕯️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_10",
    "overlay_type": "caption",
    "sort_order": 212
  },
  {
    "alt_text": "Chạy ngay đi",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Chạy ngay đi 💨",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DC2626",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏃",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_11",
    "overlay_type": "caption",
    "sort_order": 213
  },
  {
    "alt_text": "Ủa rồi khúc này ai diễn?",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Ủa rồi khúc này ai diễn?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#312E81",
          "#4F46E5"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎬",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_12",
    "overlay_type": "caption",
    "sort_order": 214
  },
  {
    "alt_text": "Cái gì vậy TikTok ơi?",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Cái gì vậy TikTok ơi?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F172A",
          "#1E293B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📱",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_13",
    "overlay_type": "caption",
    "sort_order": 215
  },
  {
    "alt_text": "Khoan, cho tui quê xíu.",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Khoan, cho tui quê xíu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#DB2777"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🙈",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_14",
    "overlay_type": "caption",
    "sort_order": 216
  },
  {
    "alt_text": "Đứng hình mất năm giây.",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Đứng hình mất năm giây.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#3F3F46",
          "#52525B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🗿",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_15",
    "overlay_type": "caption",
    "sort_order": 217
  },
  {
    "alt_text": "Tư liệu này xin được giữ kín.",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Tư liệu này xin được giữ kín.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔒",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_16",
    "overlay_type": "caption",
    "sort_order": 218
  },
  {
    "alt_text": "Đừng cắt khúc này lên TikTok.",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Đừng cắt khúc này lên TikTok.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B91C1C",
          "#DC2626"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "✂️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_17",
    "overlay_type": "caption",
    "sort_order": 219
  },
  {
    "alt_text": "Quay có một lần mà trúng hết.",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Quay có một lần mà trúng hết.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎯",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_18",
    "overlay_type": "caption",
    "sort_order": 220
  },
  {
    "alt_text": "Không biết nói gì nên gửi mặt.",
    "category": "pdk_tiktok",
    "data": {
      "type": "static_content",
      "text": "Không biết nói gì nên gửi mặt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4B5563",
          "#6B7280"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😐",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_tiktok_19",
    "overlay_type": "caption",
    "sort_order": 221
  },
  {
    "alt_text": "Bét Phen Pho Ri Vờ",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Bét Phen Pho Ri Vờ 👯",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#EA580C",
          "#F97316"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👯",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_0",
    "overlay_type": "caption",
    "sort_order": 222
  },
  {
    "alt_text": "Bạn là cục vàng của tui",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Bạn là cục vàng của tui ✨",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#CA8A04",
          "#EAB308"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌟",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_1",
    "overlay_type": "caption",
    "sort_order": 223
  },
  {
    "alt_text": "Trên tình bạn dưới tình yêu",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Trên tình bạn dưới tình yêu 💖",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DB2777",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💖",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_2",
    "overlay_type": "caption",
    "sort_order": 224
  },
  {
    "alt_text": "Lên đồ đi chơi thôiiiii",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Lên đồ đi chơi thôiiiii 🛵",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7C3AED",
          "#9333EA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛵",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_3",
    "overlay_type": "caption",
    "sort_order": 225
  },
  {
    "alt_text": "Tớ thích cậu.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Tớ thích cậu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#E11D48",
          "#F43F5E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💘",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_4",
    "overlay_type": "caption",
    "sort_order": 226
  },
  {
    "alt_text": "Nhìn mê ghê.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Nhìn mê ghê.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#BE123C",
          "#E11D48"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😍",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_5",
    "overlay_type": "caption",
    "sort_order": 227
  },
  {
    "alt_text": "Đáng yêu vậy trời.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Đáng yêu vậy trời. ✨",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥺",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_6",
    "overlay_type": "caption",
    "sort_order": 228
  },
  {
    "alt_text": "Tớ gửi ảnh, cậu gửi tim nha.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Tớ gửi ảnh, cậu gửi tim nha.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#C026D3",
          "#D946EF"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💌",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_7",
    "overlay_type": "caption",
    "sort_order": 229
  },
  {
    "alt_text": "Hôm nay cậu có nhớ tớ tí nào không?",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Hôm nay cậu có nhớ tớ tí nào không?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4338CA",
          "#6366F1"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💭",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_8",
    "overlay_type": "caption",
    "sort_order": 230
  },
  {
    "alt_text": "Cậu rảnh không? Tớ muốn làm phiền.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Cậu rảnh không? Tớ muốn làm phiền.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_9",
    "overlay_type": "caption",
    "sort_order": 231
  },
  {
    "alt_text": "Tấm này gửi riêng cậu trước.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Tấm này gửi riêng cậu trước.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#475569"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤫",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_10",
    "overlay_type": "caption",
    "sort_order": 232
  },
  {
    "alt_text": "Gặp cậu rồi, quên mất định nói gì.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Gặp cậu rồi, quên mất định nói gì.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#BE185D",
          "#F43F5E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😳",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_11",
    "overlay_type": "caption",
    "sort_order": 233
  },
  {
    "alt_text": "Cho tớ ngồi cạnh cậu hôm nay nha?",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Cho tớ ngồi cạnh cậu hôm nay nha?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#14B8A6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_12",
    "overlay_type": "caption",
    "sort_order": 234
  },
  {
    "alt_text": "Cậu nhắn thêm một câu đi, tớ đang vui.",
    "category": "pdk_love_bond",
    "data": {
      "type": "static_content",
      "text": "Cậu nhắn thêm một câu đi, tớ đang vui.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#2563EB",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💬",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_bond_13",
    "overlay_type": "caption",
    "sort_order": 235
  },
  {
    "alt_text": "Locket xác nhận bạn đẹp trai.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận bạn đẹp trai. ✅",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😎",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_0",
    "overlay_type": "caption",
    "sort_order": 236
  },
  {
    "alt_text": "Locket xác nhận bạn xinh gái.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận bạn xinh gái. ✅",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#BE185D",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_1",
    "overlay_type": "caption",
    "sort_order": 237
  },
  {
    "alt_text": "Locket xác nhận bạn cười có duyên.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận bạn cười có duyên.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#D97706",
          "#F59E0B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😁",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_2",
    "overlay_type": "caption",
    "sort_order": 238
  },
  {
    "alt_text": "Locket xác nhận người trong ảnh rất đáng yêu.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận người trong ảnh rất đáng yêu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#E11D48",
          "#F43F5E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥰",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_3",
    "overlay_type": "caption",
    "sort_order": 239
  },
  {
    "alt_text": "Locket xác nhận ảnh này đáng lưu.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận ảnh này đáng lưu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1D4ED8",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💾",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_4",
    "overlay_type": "caption",
    "sort_order": 240
  },
  {
    "alt_text": "Locket xác nhận hội bạn này hơi ồn.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận hội bạn này hơi ồn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#EA580C",
          "#F97316"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📢",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_5",
    "overlay_type": "caption",
    "sort_order": 241
  },
  {
    "alt_text": "Locket xác nhận hôm nay bạn lên đồ đẹp.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận hôm nay bạn lên đồ đẹp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4338CA",
          "#6366F1"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👔",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_6",
    "overlay_type": "caption",
    "sort_order": 242
  },
  {
    "alt_text": "Locket xác nhận hai bạn đứng cạnh nhau hợp ghê.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận hai bạn đứng cạnh nhau hợp ghê.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#DB2777"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_7",
    "overlay_type": "caption",
    "sort_order": 243
  },
  {
    "alt_text": "Locket xác nhận đã có người xem lại ảnh này.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận đã có người xem lại ảnh này.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👀",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_8",
    "overlay_type": "caption",
    "sort_order": 244
  },
  {
    "alt_text": "Locket xác nhận tấm này được gửi riêng cho bạn.",
    "category": "pdk_verify",
    "data": {
      "type": "static_content",
      "text": "Locket xác nhận tấm này được gửi riêng cho bạn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#6D28D9",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔐",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_verify_9",
    "overlay_type": "caption",
    "sort_order": 245
  },
  {
    "alt_text": "Chơi thân nên mới dám đăng.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Chơi thân nên mới dám đăng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#3F3F46"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😈",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_0",
    "overlay_type": "caption",
    "sort_order": 246
  },
  {
    "alt_text": "Tình bạn này có quá nhiều bằng chứng.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Tình bạn này có quá nhiều bằng chứng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_1",
    "overlay_type": "caption",
    "sort_order": 247
  },
  {
    "alt_text": "Tấm đẹp nhất của mày tao để riêng. Tấm này đăng.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Tấm đẹp nhất của mày tao để riêng. Tấm này đăng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DC2626",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤡",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_2",
    "overlay_type": "caption",
    "sort_order": 248
  },
  {
    "alt_text": "Ai chớp mắt người đó bao trà sữa.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Ai chớp mắt người đó bao trà sữa.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#92400E",
          "#B45309"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_3",
    "overlay_type": "caption",
    "sort_order": 249
  },
  {
    "alt_text": "Tưởng chụp nhóm, hóa ra chụp mình tao đẹp.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Tưởng chụp nhóm, hóa ra chụp mình tao đẹp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#86198F",
          "#A21CAF"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💅",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_4",
    "overlay_type": "caption",
    "sort_order": 250
  },
  {
    "alt_text": "Một đứa tạo dáng, ba đứa phá.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Một đứa tạo dáng, ba đứa phá.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0369A1",
          "#0284C7"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤪",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_5",
    "overlay_type": "caption",
    "sort_order": 251
  },
  {
    "alt_text": "Chụp xong mới nhớ mình đang giận nhau.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Chụp xong mới nhớ mình đang giận nhau.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😒",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_6",
    "overlay_type": "caption",
    "sort_order": 252
  },
  {
    "alt_text": "Gặp nhau năm phút, có chuyện kể ba tiếng.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Gặp nhau năm phút, có chuyện kể ba tiếng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#C2410C",
          "#EA580C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🗣️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_7",
    "overlay_type": "caption",
    "sort_order": 253
  },
  {
    "alt_text": "Kỷ niệm đẹp, góc chụp thì tùy đứa.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Kỷ niệm đẹp, góc chụp thì tùy đứa.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E3A8A",
          "#1D4ED8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📐",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_8",
    "overlay_type": "caption",
    "sort_order": 254
  },
  {
    "alt_text": "Mày có quyền im lặng, tao có quyền lưu ảnh.",
    "category": "pdk_roast",
    "data": {
      "type": "static_content",
      "text": "Mày có quyền im lặng, tao có quyền lưu ảnh.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#111827",
          "#374151"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⚖️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_roast_9",
    "overlay_type": "caption",
    "sort_order": 255
  },
  {
    "alt_text": "Nay xinh, báo vậy thôi.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Nay xinh, báo vậy thôi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#BE185D",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪞",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_0",
    "overlay_type": "caption",
    "sort_order": 256
  },
  {
    "alt_text": "Đi mua bánh mì mà lên đồ hơi kỹ.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Đi mua bánh mì mà lên đồ hơi kỹ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥖",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_1",
    "overlay_type": "caption",
    "sort_order": 257
  },
  {
    "alt_text": "Tóc nay chịu hợp tác.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Tóc nay chịu hợp tác.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4338CA",
          "#6366F1"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💇",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_2",
    "overlay_type": "caption",
    "sort_order": 258
  },
  {
    "alt_text": "Mặt mộc, môi có tí son.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Mặt mộc, môi có tí son.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#E11D48",
          "#FB7185"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💄",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_3",
    "overlay_type": "caption",
    "sort_order": 259
  },
  {
    "alt_text": "Ánh sáng đẹp, tranh thủ cái.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Ánh sáng đẹp, tranh thủ cái.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#CA8A04",
          "#EAB308"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☀️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_4",
    "overlay_type": "caption",
    "sort_order": 260
  },
  {
    "alt_text": "Outfit này đáng được ra khỏi nhà.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Outfit này đáng được ra khỏi nhà.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#475569"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧥",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_5",
    "overlay_type": "caption",
    "sort_order": 261
  },
  {
    "alt_text": "Camera trước vừa làm hòa với tui.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Camera trước vừa làm hòa với tui.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#14B8A6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤳",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_6",
    "overlay_type": "caption",
    "sort_order": 262
  },
  {
    "alt_text": "Đứng cạnh cửa sổ tự nhiên thấy yêu đời.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Đứng cạnh cửa sổ tự nhiên thấy yêu đời.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0369A1",
          "#38BDF8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪟",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_7",
    "overlay_type": "caption",
    "sort_order": 263
  },
  {
    "alt_text": "Tấm thứ 32 mới dám gửi.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Tấm thứ 32 mới dám gửi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#3F3F46",
          "#52525B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎞️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_8",
    "overlay_type": "caption",
    "sort_order": 264
  },
  {
    "alt_text": "Chụp vội mà ưng thiệt.",
    "category": "pdk_selfie",
    "data": {
      "type": "static_content",
      "text": "Chụp vội mà ưng thiệt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#6D28D9",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⚡",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_selfie_9",
    "overlay_type": "caption",
    "sort_order": 265
  },
  {
    "alt_text": "Ô 1 cười, ô 4 hết cứu.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Ô 1 cười, ô 4 hết cứu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#27272A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎞️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_0",
    "overlay_type": "caption",
    "sort_order": 266
  },
  {
    "alt_text": "Tấm đầu còn ngại.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Tấm đầu còn ngại.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#DB2777"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🙈",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_1",
    "overlay_type": "caption",
    "sort_order": 267
  },
  {
    "alt_text": "Chớp mắt đúng ô đẹp nhất.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Chớp mắt đúng ô đẹp nhất.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😑",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_2",
    "overlay_type": "caption",
    "sort_order": 268
  },
  {
    "alt_text": "Mỗi người nhìn một camera.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Mỗi người nhìn một camera.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1D4ED8",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👀",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_3",
    "overlay_type": "caption",
    "sort_order": 269
  },
  {
    "alt_text": "Đợi xíu, tui chưa kịp tạo dáng.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Đợi xíu, tui chưa kịp tạo dáng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#D97706",
          "#F59E0B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "✌️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_4",
    "overlay_type": "caption",
    "sort_order": 270
  },
  {
    "alt_text": "Chụp lại đi, tui đang nói.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Chụp lại đi, tui đang nói.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DC2626",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😮",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_5",
    "overlay_type": "caption",
    "sort_order": 271
  },
  {
    "alt_text": "Dải ảnh này mỗi đứa giữ một bản nha.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Dải ảnh này mỗi đứa giữ một bản nha.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🖼️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_6",
    "overlay_type": "caption",
    "sort_order": 272
  },
  {
    "alt_text": "Một ô nghiêm túc cũng khó.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Một ô nghiêm túc cũng khó.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7C3AED",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤭",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_7",
    "overlay_type": "caption",
    "sort_order": 273
  },
  {
    "alt_text": "Đếm tới ba mà nó chụp ở hai.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Đếm tới ba mà nó chụp ở hai.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0369A1",
          "#0284C7"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⏱️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_8",
    "overlay_type": "caption",
    "sort_order": 274
  },
  {
    "alt_text": "Lần sau mang thêm kính với nơ.",
    "category": "pdk_photobooth",
    "data": {
      "type": "static_content",
      "text": "Lần sau mang thêm kính với nơ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#BE185D",
          "#F472B6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎀",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_photobooth_9",
    "overlay_type": "caption",
    "sort_order": 275
  },
  {
    "alt_text": "Về tới nhà nhắn tớ nha.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Về tới nhà nhắn tớ nha.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#14B8A6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏠",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_0",
    "overlay_type": "caption",
    "sort_order": 276
  },
  {
    "alt_text": "Mai mình ăn gì?",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Mai mình ăn gì?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#D97706",
          "#F59E0B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍲",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_1",
    "overlay_type": "caption",
    "sort_order": 277
  },
  {
    "alt_text": "Để dành miếng cuối cho cậu nè.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Để dành miếng cuối cho cậu nè.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#BE185D",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍰",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_2",
    "overlay_type": "caption",
    "sort_order": 278
  },
  {
    "alt_text": "Hôm nay ôm hơi ít.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Hôm nay ôm hơi ít.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#6D28D9",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🫂",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_3",
    "overlay_type": "caption",
    "sort_order": 279
  },
  {
    "alt_text": "Còn bao nhiêu bữa nữa mới gặp?",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Còn bao nhiêu bữa nữa mới gặp?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1D4ED8",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🗓️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_4",
    "overlay_type": "caption",
    "sort_order": 280
  },
  {
    "alt_text": "Tớ qua đón, đứng đó nha.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Tớ qua đón, đứng đó nha.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛵",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_5",
    "overlay_type": "caption",
    "sort_order": 281
  },
  {
    "alt_text": "Áo cậu cho mượn chắc khó đòi.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Áo cậu cho mượn chắc khó đòi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#334155",
          "#475569"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👕",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_6",
    "overlay_type": "caption",
    "sort_order": 282
  },
  {
    "alt_text": "Hôm nay tớ kể cậu nghe nhiều chuyện lắm.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Hôm nay tớ kể cậu nghe nhiều chuyện lắm.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4338CA",
          "#6366F1"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎧",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_7",
    "overlay_type": "caption",
    "sort_order": 283
  },
  {
    "alt_text": "Ở cạnh cậu tớ cười hơi to.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Ở cạnh cậu tớ cười hơi to.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#E11D48",
          "#F43F5E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😆",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_8",
    "overlay_type": "caption",
    "sort_order": 284
  },
  {
    "alt_text": "Tấm này để chung với ảnh lần đầu đi chơi nha.",
    "category": "pdk_love",
    "data": {
      "type": "static_content",
      "text": "Tấm này để chung với ảnh lần đầu đi chơi nha.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9D174D",
          "#DB2777"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💞",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_love_9",
    "overlay_type": "caption",
    "sort_order": 285
  },
  {
    "alt_text": "Cho xem mặt với.",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Cho xem mặt với.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#2563EB",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👀",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_0",
    "overlay_type": "caption",
    "sort_order": 286
  },
  {
    "alt_text": "Gửi tui góc nhìn bên đó đi.",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Gửi tui góc nhìn bên đó đi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0D9488",
          "#14B8A6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌍",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_1",
    "overlay_type": "caption",
    "sort_order": 287
  },
  {
    "alt_text": "Hôm nay cậu mặc gì?",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Hôm nay cậu mặc gì?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DB2777",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👗",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_2",
    "overlay_type": "caption",
    "sort_order": 288
  },
  {
    "alt_text": "Một tấm thôi, không cần đẹp.",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Một tấm thôi, không cần đẹp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#3F3F46",
          "#52525B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📷",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_3",
    "overlay_type": "caption",
    "sort_order": 289
  },
  {
    "alt_text": "Ai đang ăn gì, gửi coi.",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Ai đang ăn gì, gửi coi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#EA580C",
          "#F97316"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍜",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_4",
    "overlay_type": "caption",
    "sort_order": 290
  },
  {
    "alt_text": "Chụp bầu trời chỗ cậu đi.",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Chụp bầu trời chỗ cậu đi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0284C7",
          "#38BDF8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☁️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_5",
    "overlay_type": "caption",
    "sort_order": 291
  },
  {
    "alt_text": "Tui gửi trước rồi, tới lượt cậu.",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Tui gửi trước rồi, tới lượt cậu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7C3AED",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👉",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_6",
    "overlay_type": "caption",
    "sort_order": 292
  },
  {
    "alt_text": "Đang ở đâu mà im re?",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Đang ở đâu mà im re?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DC2626",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📍",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_7",
    "overlay_type": "caption",
    "sort_order": 293
  },
  {
    "alt_text": "Đổi ảnh ngẫu nhiên trong máy không?",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Đổi ảnh ngẫu nhiên trong máy không?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#059669",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔀",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_8",
    "overlay_type": "caption",
    "sort_order": 294
  },
  {
    "alt_text": "Gửi tấm có mặt cậu ấy, đừng gửi trần nhà nữa.",
    "category": "pdk_ping",
    "data": {
      "type": "static_content",
      "text": "Gửi tấm có mặt cậu ấy, đừng gửi trần nhà nữa.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🙃",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_ping_9",
    "overlay_type": "caption",
    "sort_order": 295
  },
  {
    "alt_text": "Nay hơi lặng, mai kể.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Nay hơi lặng, mai kể.",
      "text_color": "#E2E8F0",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌫️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_0",
    "overlay_type": "caption",
    "sort_order": 296
  },
  {
    "alt_text": "Mưa đúng lúc vừa gội đầu.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Mưa đúng lúc vừa gội đầu.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0369A1",
          "#0284C7"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🚿",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_1",
    "overlay_type": "caption",
    "sort_order": 297
  },
  {
    "alt_text": "Tự nhiên muốn nghe một giọng quen.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Tự nhiên muốn nghe một giọng quen.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#312E81",
          "#4338CA"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎧",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_2",
    "overlay_type": "caption",
    "sort_order": 298
  },
  {
    "alt_text": "Đèn đường hôm nay đẹp ghê.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Đèn đường hôm nay đẹp ghê.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💡",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_3",
    "overlay_type": "caption",
    "sort_order": 299
  },
  {
    "alt_text": "Có chuyện nhỏ xíu mà nghĩ cả chiều.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Có chuyện nhỏ xíu mà nghĩ cả chiều.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💭",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_4",
    "overlay_type": "caption",
    "sort_order": 300
  },
  {
    "alt_text": "Trời mưa, quán cũ vẫn mở.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Trời mưa, quán cũ vẫn mở.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#92400E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☕",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_5",
    "overlay_type": "caption",
    "sort_order": 301
  },
  {
    "alt_text": "Tối nay nghe lại bài đó.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Tối nay nghe lại bài đó.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4C1D95",
          "#6D28D9"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎶",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_6",
    "overlay_type": "caption",
    "sort_order": 302
  },
  {
    "alt_text": "Hôm nay cho tớ yên một lát nha.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Hôm nay cho tớ yên một lát nha.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#065F46",
          "#047857"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍃",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_7",
    "overlay_type": "caption",
    "sort_order": 303
  },
  {
    "alt_text": "Ước gì có người rủ đi ăn khuya.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Ước gì có người rủ đi ăn khuya.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#9A3412",
          "#C2410C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍲",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_8",
    "overlay_type": "caption",
    "sort_order": 304
  },
  {
    "alt_text": "Mưa tạnh rồi, tớ vẫn ngồi đây.",
    "category": "pdk_mood",
    "data": {
      "type": "static_content",
      "text": "Mưa tạnh rồi, tớ vẫn ngồi đây.",
      "text_color": "#E2E8F0",
      "background": {
        "colors": [
          "#0F172A",
          "#1E293B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌧️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_mood_9",
    "overlay_type": "caption",
    "sort_order": 305
  },
  {
    "alt_text": "Đợi chụp xong rồi gắp!",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Đợi chụp xong rồi gắp!",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DC2626",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥢",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_0",
    "overlay_type": "caption",
    "sort_order": 306
  },
  {
    "alt_text": "Món này lần sau dẫn cậu đi ăn.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Món này lần sau dẫn cậu đi ăn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#D97706",
          "#F59E0B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍽️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_1",
    "overlay_type": "caption",
    "sort_order": 307
  },
  {
    "alt_text": "Tính ăn nhẹ, gọi thêm ba món.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Tính ăn nhẹ, gọi thêm ba món.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#EA580C",
          "#F97316"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍕",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_2",
    "overlay_type": "caption",
    "sort_order": 308
  },
  {
    "alt_text": "Ly đầu ngày, nói chuyện sau.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Ly đầu ngày, nói chuyện sau.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#92400E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "☕",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_3",
    "overlay_type": "caption",
    "sort_order": 309
  },
  {
    "alt_text": "Mì cay cấp một mà ngồi khóc.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Mì cay cấp một mà ngồi khóc.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B91C1C",
          "#DC2626"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌶️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_4",
    "overlay_type": "caption",
    "sort_order": 310
  },
  {
    "alt_text": "Quán quen, món cũ, người mới đi cùng.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Quán quen, món cũ, người mới đi cùng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#14B8A6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_5",
    "overlay_type": "caption",
    "sort_order": 311
  },
  {
    "alt_text": "Trà sữa ít đường, thêm hai topping.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Trà sữa ít đường, thêm hai topping.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#92400E",
          "#B45309"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🧊",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_6",
    "overlay_type": "caption",
    "sort_order": 312
  },
  {
    "alt_text": "Cà phê tan đá, deadline vẫn còn.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Cà phê tan đá, deadline vẫn còn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💻",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_7",
    "overlay_type": "caption",
    "sort_order": 313
  },
  {
    "alt_text": "Miếng cuối ai ăn khai mau.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Miếng cuối ai ăn khai mau.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍗",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_8",
    "overlay_type": "caption",
    "sort_order": 314
  },
  {
    "alt_text": "Chụp xong mới phát hiện quên gọi cơm.",
    "category": "pdk_food",
    "data": {
      "type": "static_content",
      "text": "Chụp xong mới phát hiện quên gọi cơm.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍚",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_food_9",
    "overlay_type": "caption",
    "sort_order": 315
  },
  {
    "alt_text": "5/5 cho người rủ đi.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "5/5 cho người rủ đi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#CA8A04",
          "#EAB308"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⭐",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_0",
    "overlay_type": "caption",
    "sort_order": 316
  },
  {
    "alt_text": "Món này 9/10, trừ một vì hơi ít.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "Món này 9/10, trừ một vì hơi ít.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#EA580C",
          "#F97316"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍛",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_1",
    "overlay_type": "caption",
    "sort_order": 317
  },
  {
    "alt_text": "10/10, lần sau vẫn gọi đúng món này.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "10/10, lần sau vẫn gọi đúng món này.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#16A34A",
          "#22C55E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "💯",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_2",
    "overlay_type": "caption",
    "sort_order": 318
  },
  {
    "alt_text": "Góc chụp 10 điểm, mẫu chớp mắt trừ 1.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "Góc chụp 10 điểm, mẫu chớp mắt trừ 1.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#2563EB",
          "#3B82F6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_3",
    "overlay_type": "caption",
    "sort_order": 319
  },
  {
    "alt_text": "Nhạc hay, ghế êm, ngồi quên giờ.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "Nhạc hay, ghế êm, ngồi quên giờ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#6D28D9",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛋️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_4",
    "overlay_type": "caption",
    "sort_order": 320
  },
  {
    "alt_text": "Quán nhỏ xíu mà bánh ngon thiệt.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "Quán nhỏ xíu mà bánh ngon thiệt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥐",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_5",
    "overlay_type": "caption",
    "sort_order": 321
  },
  {
    "alt_text": "8/10, thêm miếng chanh là đủ.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "8/10, thêm miếng chanh là đủ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4D7C0F",
          "#84CC16"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_6",
    "overlay_type": "caption",
    "sort_order": 322
  },
  {
    "alt_text": "Hẹn 7 giờ, 8 giờ đủ mặt. 6/10 đúng giờ.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "Hẹn 7 giờ, 8 giờ đủ mặt. 6/10 đúng giờ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DC2626",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⏰",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_7",
    "overlay_type": "caption",
    "sort_order": 323
  },
  {
    "alt_text": "Ảnh rung nhưng coi lại vẫn cười. 10/10.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "Ảnh rung nhưng coi lại vẫn cười. 10/10.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DB2777",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "😂",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_8",
    "overlay_type": "caption",
    "sort_order": 324
  },
  {
    "alt_text": "Một sao vì cậu ăn hết khoai.",
    "category": "pdk_review",
    "data": {
      "type": "static_content",
      "text": "Một sao vì cậu ăn hết khoai.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍟",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_review_9",
    "overlay_type": "caption",
    "sort_order": 325
  },
  {
    "alt_text": "Deadline dí tới bàn bên.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Deadline dí tới bàn bên.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B91C1C",
          "#DC2626"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🚨",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_0",
    "overlay_type": "caption",
    "sort_order": 326
  },
  {
    "alt_text": "Mở laptop ra, việc đầu tiên là chọn nhạc.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Mở laptop ra, việc đầu tiên là chọn nhạc.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4338CA",
          "#6366F1"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎧",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_1",
    "overlay_type": "caption",
    "sort_order": 327
  },
  {
    "alt_text": "Đi học đủ, hiểu tới đâu tính tới đó.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Đi học đủ, hiểu tới đâu tính tới đó.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0369A1",
          "#0284C7"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎒",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_2",
    "overlay_type": "caption",
    "sort_order": 328
  },
  {
    "alt_text": "Slide 36 rồi thầy ơi.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Slide 36 rồi thầy ơi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📊",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_3",
    "overlay_type": "caption",
    "sort_order": 329
  },
  {
    "alt_text": "Họp nhóm tám người, nói chuyện ba đứa.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Họp nhóm tám người, nói chuyện ba đứa.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👥",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_4",
    "overlay_type": "caption",
    "sort_order": 330
  },
  {
    "alt_text": "Giảng viên bảo câu này dễ.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Giảng viên bảo câu này dễ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🫠",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_5",
    "overlay_type": "caption",
    "sort_order": 331
  },
  {
    "alt_text": "Có mặt ở lớp, tâm trí ở căn tin.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Có mặt ở lớp, tâm trí ở căn tin.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#EA580C",
          "#F97316"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍜",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_6",
    "overlay_type": "caption",
    "sort_order": 332
  },
  {
    "alt_text": "Nộp bài lúc 23:59, tay vẫn run.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Nộp bài lúc 23:59, tay vẫn run.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#991B1B",
          "#B91C1C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⏳",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_7",
    "overlay_type": "caption",
    "sort_order": 333
  },
  {
    "alt_text": "Hết tiết chưa, tui đói.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Hết tiết chưa, tui đói.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤤",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_8",
    "overlay_type": "caption",
    "sort_order": 334
  },
  {
    "alt_text": "Mở file final_chot_lan_cuoi_3.",
    "category": "pdk_student",
    "data": {
      "type": "static_content",
      "text": "Mở file final_chot_lan_cuoi_3.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#6D28D9",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📁",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_student_9",
    "overlay_type": "caption",
    "sort_order": 335
  },
  {
    "alt_text": "Ai còn thức giơ tay.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Ai còn thức giơ tay.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E1B4B",
          "#312E81"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🙋",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_0",
    "overlay_type": "caption",
    "sort_order": 336
  },
  {
    "alt_text": "00:17 rồi mà vẫn lựa ảnh.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "00:17 rồi mà vẫn lựa ảnh.",
      "text_color": "#E2E8F0",
      "background": {
        "colors": [
          "#0F172A",
          "#1E293B"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🕛",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_1",
    "overlay_type": "caption",
    "sort_order": 337
  },
  {
    "alt_text": "Định ngủ từ hai tiếng trước.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Định ngủ từ hai tiếng trước.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛌",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_2",
    "overlay_type": "caption",
    "sort_order": 338
  },
  {
    "alt_text": "Khuya rồi, cậu ngủ chưa?",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Khuya rồi, cậu ngủ chưa?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E3A8A",
          "#1D4ED8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌙",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_3",
    "overlay_type": "caption",
    "sort_order": 339
  },
  {
    "alt_text": "Cả nhà ngủ, mình còn rửa ly.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Cả nhà ngủ, mình còn rửa ly.",
      "text_color": "#E2E8F0",
      "background": {
        "colors": [
          "#111827",
          "#1F2937"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🥛",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_4",
    "overlay_type": "caption",
    "sort_order": 340
  },
  {
    "alt_text": "Bài cuối rồi tắt nhạc, hứa.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Bài cuối rồi tắt nhạc, hứa.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4C1D95",
          "#6D28D9"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎵",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_5",
    "overlay_type": "caption",
    "sort_order": 341
  },
  {
    "alt_text": "Đói nhưng lười xuống bếp.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Đói nhưng lười xuống bếp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#78350F",
          "#92400E"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🍜",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_6",
    "overlay_type": "caption",
    "sort_order": 342
  },
  {
    "alt_text": "Gửi tấm này rồi cất điện thoại.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Gửi tấm này rồi cất điện thoại.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#18181B",
          "#27272A"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📵",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_7",
    "overlay_type": "caption",
    "sort_order": 343
  },
  {
    "alt_text": "Đêm nay cửa sổ mát ghê.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Đêm nay cửa sổ mát ghê.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#115E59"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌬️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_8",
    "overlay_type": "caption",
    "sort_order": 344
  },
  {
    "alt_text": "Mai dậy sớm, câu nói quen thuộc.",
    "category": "pdk_night",
    "data": {
      "type": "static_content",
      "text": "Mai dậy sớm, câu nói quen thuộc.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#991B1B",
          "#B91C1C"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⏰",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_night_9",
    "overlay_type": "caption",
    "sort_order": 345
  },
  {
    "alt_text": "Lên xe đi, tới đâu hay tới đó.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Lên xe đi, tới đâu hay tới đó.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0284C7",
          "#0EA5E9"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛵",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_0",
    "overlay_type": "caption",
    "sort_order": 346
  },
  {
    "alt_text": "Hẹn đi ăn, cuối cùng ra biển.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Hẹn đi ăn, cuối cùng ra biển.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0369A1",
          "#38BDF8"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌊",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_1",
    "overlay_type": "caption",
    "sort_order": 347
  },
  {
    "alt_text": "Đi gần thôi mà chụp hết pin.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Đi gần thôi mà chụp hết pin.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DC2626",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪫",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_2",
    "overlay_type": "caption",
    "sort_order": 348
  },
  {
    "alt_text": "Ngồi sau nhớ giữ nón cho tui.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Ngồi sau nhớ giữ nón cho tui.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🪖",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_3",
    "overlay_type": "caption",
    "sort_order": 349
  },
  {
    "alt_text": "Cả xe hát, tài xế im lặng.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Cả xe hát, tài xế im lặng.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#7C3AED",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎤",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_4",
    "overlay_type": "caption",
    "sort_order": 350
  },
  {
    "alt_text": "Tạt ngang mà thành quán ruột.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Tạt ngang mà thành quán ruột.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🏠",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_5",
    "overlay_type": "caption",
    "sort_order": 351
  },
  {
    "alt_text": "Rẽ nhầm, gặp đường đẹp.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Rẽ nhầm, gặp đường đẹp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#14B8A6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🛣️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_6",
    "overlay_type": "caption",
    "sort_order": 352
  },
  {
    "alt_text": "Gió làm tóc hết cứu rồi.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Gió làm tóc hết cứu rồi.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🌪️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_7",
    "overlay_type": "caption",
    "sort_order": 353
  },
  {
    "alt_text": "Gặp chỗ đẹp, tấp vô chụp.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Gặp chỗ đẹp, tấp vô chụp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#DB2777",
          "#EC4899"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📸",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_8",
    "overlay_type": "caption",
    "sort_order": 354
  },
  {
    "alt_text": "Về tới nhà mới thấy trong túi còn vé.",
    "category": "pdk_trip",
    "data": {
      "type": "static_content",
      "text": "Về tới nhà mới thấy trong túi còn vé.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E293B",
          "#334155"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎟️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_trip_9",
    "overlay_type": "caption",
    "sort_order": 355
  },
  {
    "alt_text": "Điểm danh trước khi ngủ.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Điểm danh trước khi ngủ.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#1E3A8A",
          "#2563EB"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📝",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_0",
    "overlay_type": "caption",
    "sort_order": 356
  },
  {
    "alt_text": "Tới giờ nộp mặt.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Tới giờ nộp mặt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#EA580C",
          "#F97316"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🤳",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_1",
    "overlay_type": "caption",
    "sort_order": 357
  },
  {
    "alt_text": "Hôm nay còn đủ quân số không?",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Hôm nay còn đủ quân số không?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#047857",
          "#10B981"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🫡",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_2",
    "overlay_type": "caption",
    "sort_order": 358
  },
  {
    "alt_text": "Streak sắp tắt, cứu.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Streak sắp tắt, cứu. 🆘",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B91C1C",
          "#EF4444"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🔥",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_3",
    "overlay_type": "caption",
    "sort_order": 359
  },
  {
    "alt_text": "Một tấm mỗi ngày cho khỏi quên mặt.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Một tấm mỗi ngày cho khỏi quên mặt.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#4338CA",
          "#6366F1"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "📅",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_4",
    "overlay_type": "caption",
    "sort_order": 360
  },
  {
    "alt_text": "Nay bận, gửi tạm góc bàn.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Nay bận, gửi tạm góc bàn.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#374151",
          "#4B5563"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🖥️",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_5",
    "overlay_type": "caption",
    "sort_order": 361
  },
  {
    "alt_text": "Đã gửi ảnh, chờ đối phương hồi đáp.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Đã gửi ảnh, chờ đối phương hồi đáp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#0F766E",
          "#14B8A6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "⏳",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_6",
    "overlay_type": "caption",
    "sort_order": 362
  },
  {
    "alt_text": "Hôm nay ai chưa nộp Locket?",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Hôm nay ai chưa nộp Locket?",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#B45309",
          "#D97706"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "👀",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_7",
    "overlay_type": "caption",
    "sort_order": 363
  },
  {
    "alt_text": "Chụp đại, mai bù tấm đẹp.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Chụp đại, mai bù tấm đẹp.",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#6D28D9",
          "#8B5CF6"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🎲",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_8",
    "overlay_type": "caption",
    "sort_order": 364
  },
  {
    "alt_text": "Có mặt. Hết báo cáo.",
    "category": "pdk_streak",
    "data": {
      "type": "static_content",
      "text": "Có mặt. Hết báo cáo. ✅",
      "text_color": "#FFFFFF",
      "background": {
        "colors": [
          "#111827",
          "#374151"
        ]
      },
      "max_lines": 2,
      "icon": {
        "data": "🫡",
        "type": "emoji"
      }
    },
    "overlay_id": "caption:pdk_streak_9",
    "overlay_type": "caption",
    "sort_order": 365
  }
];

let body = $response.body;
if (body) {
  try {
    let ovData = JSON.parse(body);
    let dataBlock = (ovData.result && ovData.result.data) ? ovData.result.data : {};
    let categories = dataBlock.categories || [];
    let overlays = dataBlock.overlays || [];

    let existingCatIds = new Set(categories.map(c => c.id));
    if (!existingCatIds.has("pdk_vip")) {
      categories.unshift({ id: "pdk_vip", title: "💛 PDKteam VIP • khoapp.click" });
    }

    let genIdx = categories.findIndex(c => c.id === "general");
    let insertIdx = genIdx !== -1 ? genIdx + 1 : 1;

    CUSTOM_CATEGORIES.forEach((cat, offset) => {
      if (!existingCatIds.has(cat.id)) {
        categories.splice(insertIdx + offset, 0, cat);
      }
    });

    let existingOvIds = new Set(overlays.map(o => o.overlay_id));
    for (let i = CUSTOM_OVERLAYS.length - 1; i >= 0; i--) {
      let item = CUSTOM_OVERLAYS[i];
      if (!existingOvIds.has(item.overlay_id)) {
        overlays.unshift(item);
      }
    }

    dataBlock.categories = categories;
    dataBlock.overlays = overlays;
    if (ovData.result) ovData.result.data = dataBlock;

    $done({ body: JSON.stringify(ovData) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
