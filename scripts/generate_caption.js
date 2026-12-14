const QUOTES_POOL = [
  { text: "Không có cái gì đến với bạn là miễn phí. Hãy tôn trọng chất xám của họ.", author: "Phạm Duy Khánh" },
  { text: "Không gì là không thể.", author: "Phạm Duy Khánh" },
  { text: "Tôi đã thất bại hết lần này đến lần khác. Và đó là lý do tôi thành công.", author: "Michael Jordan" },
  { text: "Ngày mai là một ngày mới, chưa có lỗi lầm nào.", author: "L. M. Montgomery" },
  { text: "Điều cốt yếu thì mắt thường không nhìn thấy được.", author: "Antoine de Saint-Exupéry" },
  { text: "Tôi không sợ giông bão, vì tôi đang học cách lái con thuyền của mình.", author: "Louisa May Alcott" },
  { text: "Thời gian của bạn có hạn. Đừng phí nó để sống cuộc đời của người khác.", author: "Steve Jobs" },
  { text: "Một mình, ta làm được rất ít. Cùng nhau, ta làm được rất nhiều.", author: "Helen Keller" },
  { text: "Đừng mải bàn thế nào là người tốt. Hãy trở thành người như thế.", author: "Marcus Aurelius" },
  { text: "Chẳng đâu thoải mái bằng ở nhà.", author: "Jane Austen" },
  { text: "Ta biết mình là ai, nhưng chưa biết mình có thể trở thành ai.", author: "William Shakespeare" },
  { text: "Tất cả chúng ta đều ở dưới rãnh, nhưng có người vẫn ngước nhìn sao.", author: "Oscar Wilde" },
  { text: "Hy vọng là một chú chim đậu trong tâm hồn.", author: "Emily Dickinson" },
  { text: "Muốn tiến bộ, trước hết phải hiểu.", author: "Helen Keller" },
  { text: "Hãy là chính mình, những người khác đã có người đảm nhận rồi.", author: "Oscar Wilde" },
  { text: "Hạnh phúc phụ thuộc vào chính chúng ta.", author: "Aristotle" },
  { text: "Không có con đường nào dẫn đến hạnh phúc, hạnh phúc chính là con đường.", author: "Thích Nhất Hạnh" },
  { text: "Cuộc hành trình ngàn dặm bắt đầu từ một bước chân.", author: "Lão Tử" },
  { text: "Biết đủ là giàu có.", author: "Lão Tử" },
  { text: "Giữa khó khăn luôn có cơ hội.", author: "Albert Einstein" },
  { text: "Không có gì quý hơn độc lập, tự do.", author: "Hồ Chí Minh" },
  { text: "Nơi nào có tình yêu, nơi đó có sự sống.", author: "Mahatma Gandhi" },
  { text: "Hãy tin rằng bạn có thể, và bạn đã đi được nửa chặng đường.", author: "Theodore Roosevelt" },
  { text: "Sự đơn giản là đỉnh cao của sự tinh tế.", author: "Leonardo da Vinci" }
];

const NEWS_POOL = [
  "LƯƠNG CHƯA VỀ, TRÀ SỮA ĐÃ TỚI",
  "LY CÀ PHÊ THỨ HAI ĐƯỢC PHÊ DUYỆT",
  "MIẾNG CUỐI BIẾN MẤT SAU KHI CHỤP",
  "KẾ HOẠCH ĂN KIÊNG DỜI SANG THỨ HAI",
  "ĐI UỐNG NƯỚC, VỀ MẤT MỘT NGÀY",
  "CẢ LỚP CÚI ĐẦU KHI CÔ HỎI",
  "“CÂU NÀY DỄ” KHIẾN CẢ LỚP IM LẶNG",
  "ĐỀ THI RA ĐÚNG PHẦN VỪA BỎ",
  "NHÓM ĐÃ CHỐT TÊN FILE LẦN THỨ SÁU",
  "CÒN HAI PHÚT, FILE VẪN ĐANG TẢI",
  "CAMERA TRƯỚC VỪA LÀM HÒA VỚI TÔI",
  "MỘT TẤM ĐẸP SAU 47 LẦN CHỤP",
  "HỘI BẠN ĐÃ TÌM ĐƯỢC TẤM CÙNG MỞ MẮT",
  "ĐỨA NÓI “SẮP TỚI” VỪA GỘI ĐẦU",
  "NGƯỜI ẤY XEM LOCKET, CHƯA NHẮN TIN",
  "MỘT CHỮ “Ừ” ĐƯỢC PHÂN TÍCH CẢ ĐÊM",
  "NHÂN VẬT TRONG ẢNH ĐANG NHỚ BẠN",
  "TRỜI ĐỔ MƯA SAU KHI VỪA GỘI ĐẦU",
  "HỨA NGỦ SỚM TỪ HAI TIẾNG TRƯỚC",
  "VÍ TIỀN VỪA TRẢI QUA MỘT CÚ SỐC",
  "TÀI KHOẢN CÒN 20K NHƯNG ƯỚC MƠ RẤT LỚN",
  "ĐÃ ĂN NO NHƯNG VẪN MUỐN ĂN NỮA",
  "NHÂN VẬT CHÍNH ĐANG CHỜ SHIPPER",
  "ĐỒ ĂN ĐẾN TRƯỚC CẢ NGƯỜI YÊU",
  "MỞ TỦ LẠNH LẦN THỨ MƯỜI NHƯNG KHÔNG CÓ GÌ MỚI",
  "BÁO THỨC KÊU 5 LẦN NHƯNG CHỦ NHÂN KHÔNG HỢP TÁC",
  "DỰ ĐỊNH NGỦ 10 PHÚT ĐÃ KÉO DÀI 3 TIẾNG",
  "GIƯỜNG ĐANG GIỮ NGƯỜI TRÁI PHÉP",
  "HÔM NAY QUYẾT TÂM LÀM NGƯỜI CỦA CÔNG VIỆC",
  "DANH SÁCH VIỆC CẦN LÀM ĐANG DÀI HƠN TƯƠNG LAI",
  "TRÁI TIM ĐANG ONLINE NHƯNG LÝ TRÍ ĐANG NGOẠI TUYẾN",
  "ĐỘC THÂN NHƯNG LỊCH TRÌNH NHỚ NHUNG RẤT BẬN",
  "HÔM NAY NHAN SẮC CÓ DẤU HIỆU VƯỢT CHỈ TIÊU",
  "CUỘC HẸN ĐÃ BẮT ĐẦU BẰNG CÂU “ĂN GÌ GIỜ?”"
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
  if ($request && $request.body) {
    reqJson = JSON.parse($request.body);
  }
} catch (e) {
  reqJson = {};
}

let reqData = (reqJson && typeof reqJson === "object" && reqJson.data) ? reqJson.data : (reqJson || {});
let promptTxt = String(reqData.prompt || "");
let captionType = String(reqData.type || reqData.caption_type || reqData.mode || "");
let respFmt = reqData.response_format || {};
let schemaName = (typeof respFmt === "object" && respFmt.name) ? String(respFmt.name) : "";
let jsonSchemaProps = (respFmt.json_schema && respFmt.json_schema.schema && respFmt.json_schema.schema.properties)
  ? respFmt.json_schema.schema.properties
  : {};

let isQuote = (
  schemaName.toLowerCase().includes("quote") ||
  Boolean(jsonSchemaProps.quotes) ||
  captionType.toLowerCase().includes("quote") ||
  promptTxt.toLowerCase().includes("quote")
);

let resultPayload = {};

if (isQuote) {
  const validCats = ["famous_modern_figures", "greek_philosophy", "film_and_tv", "athlete", "pop_music"];
  let shuffledQuotes = shuffleArray(QUOTES_POOL);
  let quoteItems = shuffledQuotes.map((item, idx) => ({
    quote: item.text,
    attribution: item.author,
    category: validCats[idx % validCats.length]
  }));

  // Chuẩn Firebase Callable response cho Quote: { result: { quotes: [...] } }
  resultPayload = {
    quotes: quoteItems
  };
} else {
  let cleanNews = nextFromShuffleBag(NEWS_POOL, "pdk_news_bag_v2");
  let headlineTxt = "BREAKING NEWS: " + cleanNews;

  // Chuẩn Firebase Callable response cho Breaking News
  resultPayload = {
    caption: headlineTxt,
    headline: cleanNews,
    text: headlineTxt
  };
}

$done({
  response: {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify({ result: resultPayload })
  }
});
