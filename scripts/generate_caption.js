const QUOTES_POOL = [
  {
    "text": "Không có cái gì đến với bạn là miễn phí. Hãy tôn trọng chất xám của họ.",
    "author": "Phạm Duy Khánh"
  },
  {
    "text": "Không gì là không thể.",
    "author": "Phạm Duy Khánh"
  },
  {
    "text": "Tôi đã thất bại hết lần này đến lần khác. Và đó là lý do tôi thành công.",
    "author": "Michael Jordan"
  },
  {
    "text": "Ngày mai là một ngày mới, chưa có lỗi lầm nào.",
    "author": "L. M. Montgomery, Anne of Green Gables"
  },
  {
    "text": "Điều cốt yếu thì mắt thường không nhìn thấy được.",
    "author": "Antoine de Saint-Exupéry, Hoàng tử bé"
  },
  {
    "text": "Tôi không sợ giông bão, vì tôi đang học cách lái con thuyền của mình.",
    "author": "Louisa May Alcott, Những người phụ nữ bé nhỏ"
  },
  {
    "text": "Thời gian của bạn có hạn. Đừng phí nó để sống cuộc đời của người khác.",
    "author": "Steve Jobs"
  },
  {
    "text": "Một mình, ta làm được rất ít. Cùng nhau, ta làm được rất nhiều.",
    "author": "Helen Keller"
  },
  {
    "text": "Đừng mải bàn thế nào là người tốt. Hãy trở thành người như thế.",
    "author": "Marcus Aurelius, Suy tưởng"
  },
  {
    "text": "Chẳng đâu thoải mái bằng ở nhà.",
    "author": "Jane Austen, Emma"
  },
  {
    "text": "Ta biết mình là ai, nhưng chưa biết mình có thể trở thành ai.",
    "author": "William Shakespeare, Hamlet"
  },
  {
    "text": "Tất cả chúng ta đều ở dưới rãnh, nhưng có người vẫn ngước nhìn sao.",
    "author": "Oscar Wilde, Lady Windermere’s Fan"
  },
  {
    "text": "Hy vọng là một chú chim đậu trong tâm hồn.",
    "author": "Emily Dickinson"
  },
  {
    "text": "Tôi vào rừng vì muốn sống có chủ đích.",
    "author": "Henry David Thoreau, Walden"
  },
  {
    "text": "Muốn tiến bộ, trước hết phải hiểu.",
    "author": "Helen Keller"
  },
  {
    "text": "Không có gì là tốt hay xấu, chỉ có suy nghĩ khiến nó trở thành như vậy.",
    "author": "William Shakespeare, Hamlet"
  },
  {
    "text": "Hãy là chính mình, những người khác đã có người đảm nhận rồi.",
    "author": "Oscar Wilde"
  },
  {
    "text": "Cuộc sống chỉ có thể được hiểu khi nhìn lại, nhưng phải được sống khi hướng về phía trước.",
    "author": "Søren Kierkegaard"
  },
  {
    "text": "Hạnh phúc phụ thuộc vào chính chúng ta.",
    "author": "Aristotle"
  },
  {
    "text": "Biết mình là chưa biết gì là bước đầu tiên của tri thức.",
    "author": "Socrates"
  },
  {
    "text": "Không có con đường nào dẫn đến hạnh phúc, hạnh phúc chính là con đường.",
    "author": "Thích Nhất Hạnh"
  },
  {
    "text": "Đừng khóc vì mọi chuyện đã kết thúc, hãy mỉm cười vì nó đã xảy ra.",
    "author": "Dr. Seuss"
  },
  {
    "text": "Không ai có thể khiến bạn cảm thấy thấp kém nếu không có sự đồng ý của bạn.",
    "author": "Eleanor Roosevelt"
  },
  {
    "text": "Cuộc hành trình ngàn dặm bắt đầu từ một bước chân.",
    "author": "Lão Tử"
  },
  {
    "text": "Biết đủ là giàu có.",
    "author": "Lão Tử"
  },
  {
    "text": "Điều duy nhất chúng ta phải sợ chính là nỗi sợ.",
    "author": "Franklin D. Roosevelt"
  },
  {
    "text": "Giữa khó khăn luôn có cơ hội.",
    "author": "Albert Einstein"
  },
  {
    "text": "Không có gì quý hơn độc lập, tự do.",
    "author": "Hồ Chí Minh"
  },
  {
    "text": "Thành công là đi từ thất bại này đến thất bại khác mà không mất đi nhiệt huyết.",
    "author": "Winston Churchill"
  },
  {
    "text": "Không ai tắm hai lần trên cùng một dòng sông.",
    "author": "Heraclitus"
  },
  {
    "text": "Nơi nào có tình yêu, nơi đó có sự sống.",
    "author": "Mahatma Gandhi"
  },
  {
    "text": "Đôi khi những điều nhỏ bé chiếm nhiều không gian nhất trong trái tim.",
    "author": "A. A. Milne, Winnie-the-Pooh"
  },
  {
    "text": "Hãy tin rằng bạn có thể, và bạn đã đi được nửa chặng đường.",
    "author": "Theodore Roosevelt"
  },
  {
    "text": "Ta không thể thay đổi hướng gió, nhưng có thể điều chỉnh cánh buồm.",
    "author": "Jimmy Dean"
  },
  {
    "text": "Hãy sống sao để khi nhìn lại, bạn không phải hối tiếc vì đã không dám thử.",
    "author": "Henry David Thoreau"
  },
  {
    "text": "Thời gian tốt nhất để trồng một cái cây là hai mươi năm trước. Thời gian tốt thứ hai là hôm nay.",
    "author": "Ngạn ngữ Trung Quốc"
  },
  {
    "text": "Hãy tử tế bất cứ khi nào có thể. Và điều đó luôn luôn có thể.",
    "author": "Dalai Lama"
  },
  {
    "text": "Sự đơn giản là đỉnh cao của sự tinh tế.",
    "author": "Leonardo da Vinci"
  },
  {
    "text": "Nếu bạn muốn đi nhanh, hãy đi một mình. Nếu muốn đi xa, hãy đi cùng nhau.",
    "author": "Ngạn ngữ châu Phi"
  },
  {
    "text": "Không phải vì mọi thứ khó khăn mà chúng ta không dám; chúng khó khăn vì chúng ta không dám.",
    "author": "Seneca"
  },
  {
    "text": "Hãy biến vết thương thành trí tuệ.",
    "author": "Oprah Winfrey"
  },
  {
    "text": "Hãy sống như thể bạn sẽ chết ngày mai. Hãy học như thể bạn sẽ sống mãi mãi.",
    "author": "Mahatma Gandhi"
  }
];

const NEWS_POOL = [
  "TIN NÓNG: MỖI NGÀY: MUA HÀNG TẠI KHOAPP.CLICK",
  "CẬP NHẬT: LOCKET GOLD FREE TẠI LOCKET.KHOAPP.CICK",
  "TIN NÓNG: LƯƠNG CHƯA VỀ, TRÀ SỮA ĐÃ TỚI",
  "VỪA XONG: LY CÀ PHÊ THỨ HAI ĐƯỢC PHÊ DUYỆT",
  "TIN NÓNG: MIẾNG CUỐI BIẾN MẤT SAU KHI CHỤP",
  "CẬP NHẬT: KẾ HOẠCH ĂN KIÊNG DỜI SANG THỨ HAI",
  "TIN NÓNG: ĐI UỐNG NƯỚC, VỀ MẤT MỘT NGÀY",
  "TIN NÓNG: CẢ LỚP CÚI ĐẦU KHI CÔ HỎI",
  "VỪA XONG: “CÂU NÀY DỄ” KHIẾN CẢ LỚP IM LẶNG",
  "TIN NÓNG: ĐỀ THI RA ĐÚNG PHẦN VỪA BỎ",
  "CẬP NHẬT: NHÓM ĐÃ CHỐT TÊN FILE LẦN THỨ SÁU",
  "TRỰC TIẾP: CÒN HAI PHÚT, FILE VẪN ĐANG TẢI",
  "TIN NÓNG: CAMERA TRƯỚC VỪA LÀM HÒA VỚI TÔI",
  "VỪA XONG: MỘT TẤM ĐẸP SAU 47 LẦN CHỤP",
  "TIN NÓNG: HỘI BẠN ĐÃ TÌM ĐƯỢC TẤM CÙNG MỞ MẮT",
  "CẬP NHẬT: ĐỨA NÓI “SẮP TỚI” VỪA GỘI ĐẦU",
  "TRỰC TIẾP: HỘI BẠN TRANH CÃI VÌ TẤM NÀY",
  "TIN NÓNG: NGƯỜI ẤY XEM LOCKET, CHƯA NHẮN TIN",
  "VỪA XONG: MỘT CHỮ “Ừ” ĐƯỢC PHÂN TÍCH CẢ ĐÊM",
  "TIN NÓNG: NHÂN VẬT TRONG ẢNH ĐANG NHỚ BẠN",
  "CẬP NHẬT: TRỜI ĐỔ MƯA SAU KHI VỪA GỘI ĐẦU",
  "BẢN TIN CUỐI NGÀY: HỨA NGỦ SỚM TỪ HAI TIẾNG TRƯỚC",
  "TIN NÓNG: VÍ TIỀN VỪA TRẢI QUA MỘT CÚ SỐC",
  "VỪA XONG: TÀI KHOẢN CÒN 20K NHƯNG ƯỚC MƠ RẤT LỚN",
  "CẬP NHẬT: ĐÃ ĂN NO NHƯNG VẪN MUỐN ĂN NỮA",
  "TRỰC TIẾP: NHÂN VẬT CHÍNH ĐANG CHỜ SHIPPER",
  "TIN NÓNG: ĐỒ ĂN ĐẾN TRƯỚC CẢ NGƯỜI YÊU",
  "VỪA XONG: MỘT BỮA ĂN ĐÃ KHIẾN TÂM TRẠNG HỒI SINH",
  "TIN NÓNG: MỞ TỦ LẠNH LẦN THỨ MƯỜI NHƯNG KHÔNG CÓ GÌ MỚI",
  "CẬP NHẬT: CHIẾC BỤNG ĐÃ THẮNG LÝ TRÍ",
  "TIN NÓNG: BÁO THỨC KÊU 5 LẦN NHƯNG CHỦ NHÂN KHÔNG HỢP TÁC",
  "TRỰC TIẾP: NHÂN VẬT CHÍNH ĐANG CỐ TỈNH TÁO",
  "VỪA XONG: DỰ ĐỊNH NGỦ 10 PHÚT ĐÃ KÉO DÀI 3 TIẾNG",
  "TIN NÓNG: GIƯỜNG ĐANG GIỮ NGƯỜI TRÁI PHÉP",
  "CẬP NHẬT: HÔM NAY QUYẾT TÂM LÀM NGƯỜI CỦA CÔNG VIỆC",
  "TIN NÓNG: DANH SÁCH VIỆC CẦN LÀM ĐANG DÀI HƠN TƯƠNG LAI",
  "VỪA XONG: NHÂN VẬT CHÍNH TIẾP TỤC HẸN BẢN THÂN NGÀY MAI",
  "BẢN TIN CUỐI NGÀY: HÔM NAY ĐÃ CỐ GẮNG... ĐỂ NGÀY MAI CỐ TIẾP",
  "TIN NÓNG: TRÁI TIM ĐANG ONLINE NHƯNG LÝ TRÍ ĐANG NGOẠI TUYẾN",
  "VỪA XONG: MỘT ÁNH NHÌN KHIẾN NHÂN VẬT CHÍNH MẤT NGỦ",
  "CẬP NHẬT: ĐÃ THÍCH NGƯỜI TA NHƯNG CHƯA DÁM FOLLOW",
  "TIN NÓNG: NGƯỜI ẤY ĐĂNG STORY, TÂM TRẠNG TÔI THAY ĐỔI",
  "TRỰC TIẾP: NHÂN VẬT CHÍNH ĐANG CHỜ MỘT TIN NHẮN",
  "TIN NÓNG: ĐỘC THÂN NHƯNG LỊCH TRÌNH NHỚ NHUNG RẤT BẬN",
  "VỪA XONG: MỘT TIN NHẮN ĐÃ ĐƯỢC SOẠN NHƯNG CHƯA GỬI",
  "CẬP NHẬT: TÌNH TRẠNG MỐI QUAN HỆ VẪN ĐANG CHỜ XÁC NHẬN",
  "TIN NÓNG: HÔM NAY NHAN SẮC CÓ DẤU HIỆU VƯỢT CHỈ TIÊU",
  "VỪA XONG: NHÂN VẬT CHÍNH ĐÃ TỰ THẤY MÌNH KHÁ ỔN",
  "TRỰC TIẾP: HỘI BẠN ĐANG CƯỜI VÌ MỘT CÂU CHUYỆN KHÔNG AI HIỂU",
  "TIN NÓNG: CUỘC HẸN ĐÃ BẮT ĐẦU BẰNG CÂU “ĂN GÌ GIỜ?”",
  "CẬP NHẬT: HỘI BẠN ĐÃ CÓ MẶT ĐÔNG ĐỦ SAU 3 TIẾNG HẸN"
];

function shuffleArray(arr) {
  let copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function nextFromShuffleBag(pool, storageKey) {
  let bag = [];
  try {
    let saved = $persistentStore.read(storageKey);
    if (saved) bag = JSON.parse(saved);
  } catch (e) {
    bag = [];
  }
  if (!Array.isArray(bag) || bag.length === 0) {
    bag = shuffleArray(pool);
  }
  let item = bag.pop();
  try {
    $persistentStore.write(JSON.stringify(bag), storageKey);
  } catch (e) {}
  return item;
}

let reqJson = {};
try {
  if (typeof $request !== "undefined" && $request.body) {
    reqJson = JSON.parse($request.body);
  }
} catch (e) {
  reqJson = {};
}

let reqData = (reqJson && typeof reqJson === "object" && reqJson.data) ? reqJson.data : (reqJson || {});
let promptTxt = String(reqData.prompt || "");
let captionType = String(reqData.type || reqData.caption_type || reqData.mode || "");
let respFmt = reqData.response_format || {};
let schemaName = (typeof respFmt === "object" && respFmt.name) ? respFmt.name : "";

let isQuote = (
  schemaName === "quote_caption_options" ||
  captionType.toLowerCase().includes("quote") ||
  promptTxt.toLowerCase().includes("quote") ||
  promptTxt.toLowerCase().includes("famous quotes")
);

let fakeResp = {};

if (isQuote) {
  const validCats = ["famous_modern_figures", "greek_philosophy", "film_and_tv", "athlete", "pop_music"];
  let shuffledQuotes = shuffleArray(QUOTES_POOL);
  let quoteItems = shuffledQuotes.map((item, idx) => ({
    quote: item.text,
    attribution: item.author,
    category: validCats[idx % validCats.length]
  }));

  fakeResp = {
    result: {
      quotes: quoteItems,
      data: {
        quotes: quoteItems
      },
      status: 200
    }
  };
} else {
  let rawNews = nextFromShuffleBag(NEWS_POOL, "pdk_news_bag_v1");
  let cleanNews = rawNews.includes(":") ? rawNews.split(":", 2)[1].trim() : rawNews;
  let headlineTxt = "BREAKING NEWS: " + cleanNews;

  fakeResp = {
    result: {
      caption: headlineTxt,
      text: headlineTxt,
      headline: cleanNews,
      data: {
        caption: headlineTxt,
        text: headlineTxt,
        headline: cleanNews
      },
      status: 200
    }
  };
}

$done({
  status: 200,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate"
  },
  body: JSON.stringify(fakeResp)
});
