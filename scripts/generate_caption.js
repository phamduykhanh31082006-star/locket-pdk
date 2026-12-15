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
  { text: "Sự đơn giản là đỉnh cao của sự tinh tế.", author: "Leonardo da Vinci" },
  { text: "Đừng đếm những ngày đã qua, hãy làm cho mỗi ngày đều đáng giá.", author: "Muhammad Ali" },
  { text: "Chất lượng không phải là hành động, đó là thói quen.", author: "Aristotle" },
  { text: "Tương lai thuộc về những ai tin vào vẻ đẹp của giấc mơ.", author: "Eleanor Roosevelt" },
  { text: "Bắt đầu chính là phần quan trọng nhất của mọi công việc.", author: "Plato" },
  { text: "Thành công không phải đích đến, mà là cả một hành trình.", author: "Arthur Ashe" },
  { text: "Cách tốt nhất để dự đoán tương lai là tự tạo ra nó.", author: "Peter Drucker" },
  { text: "Học từ hôm qua, sống cho hôm nay, hy vọng cho ngày mai.", author: "Albert Einstein" },
  { text: "Kỷ luật là cầu nối giữa mục tiêu và thành tựu.", author: "Jim Rohn" },
  { text: "Nếu bạn muốn đi nhanh, hãy đi một mình. Nếu muốn đi xa, hãy đi cùng nhau.", author: "Ngạn ngữ châu Phi" },
  { text: "Sự kiên nhẫn đắng nhưng quả của nó lại ngọt.", author: "Jean-Jacques Rousseau" },
  { text: "Mọi thứ đều có vẻ bất khả thi cho đến khi nó được hoàn thành.", author: "Nelson Mandela" },
  { text: "Hãy sống như thể bạn sẽ chết vào ngày mai. Hãy học như thể bạn sẽ sống mãi mãi.", author: "Mahatma Gandhi" },
  { text: "Người bi quan thấy khó khăn trong mọi cơ hội. Người lạc quan thấy cơ hội trong mọi khó khăn.", author: "Winston Churchill" },
  { text: "Đừng bao giờ từ bỏ điều mà bạn thực sự muốn làm.", author: "Albert Einstein" },
  { text: "Trí tưởng tượng quan trọng hơn kiến thức.", author: "Albert Einstein" },
  { text: "Thay đổi suy nghĩ của bạn và bạn sẽ thay đổi thế giới của mình.", author: "Norman Vincent Peale" },
  { text: "Hạnh phúc không phải là điều có sẵn. Nó đến từ hành động của chính bạn.", author: "Đạt Lai Lạt Ma" },
  { text: "Càng làm việc chăm chỉ, tôi càng thấy mình may mắn.", author: "Thomas Jefferson" }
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
  "CUỘC HẸN ĐÃ BẮT ĐẦU BẰNG CÂU “ĂN GÌ GIỜ?”",
  "ĐANG NẰM LƯỚT ĐIỆN THOẠI THÌ NHỚ RA CHƯA LÀM BÀI",
  "TÌNH TRẠNG HIỆN TẠI: NO BỤNG ĐÓI CON MẮT",
  "SÁNG NAY DẬY SỚM ĐỂ CÓ THÊM THỜI GIAN NẰM NƯỚNG",
  "CẢM GIÁC NAY MÌNH HƠI BỊ ĐÁNG YÊU",
  "MỘT CHIẾC BỤNG ĐÓI ĐANG CẦN ĐƯỢC GIẢI CỨU",
  "CHỈ ĐỊNH MUA MỘT MÓN NHƯNG GIỎ HÀNG ĐÃ ĐẦY",
  "NHÂN PHẨM HÔM NAY ĐANG Ở MỨC BÁO ĐỘNG",
  "ĐI HỌC ĐỦ BUỔI NHƯNG KIẾN THỨC VẪN MỚI MẺ",
  "THỜI TIẾT NÀY CHỈ THÍCH HỢP ĐỂ ĐI CHƠI",
  "CẢM ƠN CUỘC ĐỜI VÌ HÔM NAY KHÔNG PHẢI THỨ HAI",
  "NÃO ĐANG TRONG CHẾ ĐỘ TIẾT KIỆM PIN",
  "TÂM HỒN TREO NGƯỢC CÀNH CÂY SAU GIỜ TRƯA",
  "MỤC TIÊU HÔM NAY: KHÔNG TIÊU TIỀN (THẤT BẠI)",
  "ĐANG TÌM LÝ DO ĐỂ TỰ THƯỞNG CHO BẢN THÂN",
  "MỘT PHÚT BỐC ĐỒNG, CẢ THÁNG ĂN MÌ TÔM",
  "ĐÃ SẴN SÀNG CHO MỘT CUỘC ĐI CHƠI BẤT NGỜ",
  "TÍN HIỆU VŨ TRỤ BẢO HÔM NAY NÊN NGHỈ NGƠI"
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

let rawBody = ($request && $request.body) ? String($request.body) : "";
let reqJson = {};
try {
  if (rawBody) reqJson = JSON.parse(rawBody);
} catch (e) {
  reqJson = {};
}

let reqData = (reqJson && typeof reqJson === "object" && reqJson.data) ? reqJson.data : (reqJson || {});
let rawLower = rawBody.toLowerCase();
let captionType = String(reqData.type || reqData.caption_type || reqData.mode || reqData.overlay_type || "").toLowerCase();
let respFmt = reqData.response_format || {};
let schemaName = (typeof respFmt === "object" && respFmt.name) ? String(respFmt.name).toLowerCase() : "";
let jsonSchemaProps = (respFmt.json_schema && respFmt.json_schema.schema && respFmt.json_schema.schema.properties)
  ? respFmt.json_schema.schema.properties
  : {};

let isQuote = (
  schemaName.includes("quote") ||
  Boolean(jsonSchemaProps.quotes) ||
  captionType.includes("quote") ||
  rawLower.includes('"quote"') ||
  rawLower.includes('"quotes"') ||
  rawLower.includes("famous_modern_figures") ||
  rawLower.includes("attribution")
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

  resultPayload = {
    quotes: quoteItems
  };
} else {
  let cleanNews = nextFromShuffleBag(NEWS_POOL, "pdk_news_bag_v4");
  let headlineTxt = "BREAKING NEWS: " + cleanNews;

  resultPayload = {
    caption: headlineTxt,
    headline: cleanNews,
    text: headlineTxt
  };
}

let respHeaders = ($response && $response.headers) ? Object.assign({}, $response.headers) : {};
delete respHeaders["content-length"];
delete respHeaders["Content-Length"];
delete respHeaders["content-encoding"];
delete respHeaders["Content-Encoding"];
respHeaders["Content-Type"] = "application/json; charset=utf-8";

$done({
  status: 200,
  headers: respHeaders,
  body: JSON.stringify({ result: resultPayload })
});
