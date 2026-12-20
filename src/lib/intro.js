// #region FORMAT
// [en]: zh = SPOKEN TEXT, show = DISPLAYED FORM, key = SOUND BEING TAUGHT, bad = WRONG READINGS
// [vn]: zh = CHỮ ĐỂ ĐỌC, show = CHỮ HIỂN THỊ, key = ÂM ĐANG HỌC, bad = CÁCH ĐỌC SAI
const word = (zh, py, vi, note = '') => ({ zh, show: zh, py, vi, note });
const sound = (key, zh, py, vi, note) => ({ key, zh, show: zh, py, vi, note });
const read = (zh, py, vi, note, ...bad) => ({ zh, show: zh, py, vi, note, bad });
const rad = (show, py, hv, vi, ex, zh = show[0]) => ({ zh, show, py, vi, note: `Bộ ${hv}. Ví dụ: ${ex}` });
// #endregion

// #region TONES
const TONES = [
  { id: 'tone-1', title: '4 thanh điệu', glyph: '妈', kind: 'tone',
    text: 'Cùng một âm "ma", đổi thanh là đổi nghĩa. Thanh 1 cao và bằng. Thanh 2 đi lên. Thanh 3 xuống thấp rồi lên. Thanh 4 hạ nhanh và dứt khoát.',
    items: [word('妈', 'mā', 'mẹ', 'Thanh 1, giữ cao và bằng'), word('麻', 'má', 'cây gai', 'Thanh 2, đi lên như hỏi lại'), word('马', 'mǎ', 'ngựa', 'Thanh 3, xuống thấp rồi lên'), word('骂', 'mà', 'mắng', 'Thanh 4, hạ nhanh'), word('八', 'bā', 'tám'), word('茶', 'chá', 'trà'), word('你', 'nǐ', 'bạn'), word('大', 'dà', 'to')] },
  { id: 'tone-2', title: 'Phân biệt thanh', glyph: '买', kind: 'tone',
    text: 'Những cặp chữ chỉ khác nhau ở thanh điệu. Nghe từng cặp vài lần trước khi làm bài.',
    items: [word('买', 'mǎi', 'mua'), word('卖', 'mài', 'bán'), word('汤', 'tāng', 'canh'), word('糖', 'táng', 'đường, kẹo'), word('书', 'shū', 'sách'), word('树', 'shù', 'cây'), word('水', 'shuǐ', 'nước'), word('睡', 'shuì', 'ngủ')] },
  { id: 'tone-3', title: 'Thanh nhẹ', glyph: '吗', kind: 'read',
    text: 'Thanh nhẹ đọc ngắn và nhẹ, pinyin không có dấu. Thanh nhẹ thường nằm ở âm tiết thứ hai.',
    items: [read('妈妈', 'māma', 'mẹ', '', 'māmā', 'māmá'), read('爸爸', 'bàba', 'bố', '', 'bàbà', 'bābà'), read('我们', 'wǒmen', 'chúng tôi', '', 'wǒmén', 'wómèn'), read('名字', 'míngzi', 'tên', '', 'míngzì', 'mìngzī'), read('谢谢', 'xièxie', 'cảm ơn', '', 'xièxiè', 'xiéxiè'), read('朋友', 'péngyou', 'bạn bè', '', 'péngyǒu', 'pèngyōu')] }
];
// #endregion

// #region INITIALS
const INITIALS = [
  { id: 'ini-1', title: 'Thanh mẫu b p m f d t n l', glyph: 'b', kind: 'sound',
    text: 'Chú ý cặp không bật hơi và bật hơi: b – p, d – t. Đặt tay trước miệng, đọc p và t phải thấy luồng hơi.',
    items: [sound('b', '波', 'bō', 'sóng', 'Như "p" đọc nhẹ, không bật hơi'), sound('p', '坡', 'pō', 'con dốc', 'Như b nhưng bật hơi mạnh'), sound('m', '摸', 'mō', 'sờ', 'Như "m"'), sound('f', '佛', 'fó', 'Phật', 'Như "ph"'), sound('d', '德', 'dé', 'đạo đức', 'Như "t" tiếng Việt'), sound('t', '特', 'tè', 'đặc biệt', 'Như "th" tiếng Việt'), sound('n', '你', 'nǐ', 'bạn', 'Như "n"'), sound('l', '乐', 'lè', 'vui', 'Như "l"')] },
  { id: 'ini-2', title: 'Thanh mẫu g k h j q x', glyph: 'j', kind: 'sound',
    text: 'g – k và j – q là hai cặp không bật hơi và bật hơi. j, q, x chỉ đi với i và ü.',
    items: [sound('g', '哥', 'gē', 'anh trai', 'Như "c" trong "cơ"'), sound('k', '科', 'kē', 'khoa', 'Như g nhưng bật hơi mạnh'), sound('h', '喝', 'hē', 'uống', 'Gần "kh", nhẹ hơn'), sound('j', '鸡', 'jī', 'gà', 'Gần "ch", môi dẹt'), sound('q', '七', 'qī', 'bảy', 'Như j nhưng bật hơi mạnh'), sound('x', '西', 'xī', 'phía tây', 'Gần "x", môi kéo ngang')] },
  { id: 'ini-3', title: 'Thanh mẫu zh ch sh r z c s', glyph: 'zh', kind: 'sound',
    text: 'zh, ch, sh, r phải uốn đầu lưỡi lên. z, c, s để đầu lưỡi thẳng, sát sau răng. Chữ i đứng sau các âm này đọc gần "ư".',
    items: [sound('zh', '知', 'zhī', 'biết', 'Gần "tr", uốn lưỡi, không bật hơi'), sound('ch', '吃', 'chī', 'ăn', 'Như zh nhưng bật hơi'), sound('sh', '诗', 'shī', 'thơ', 'Gần "s", uốn lưỡi'), sound('r', '日', 'rì', 'mặt trời, ngày', 'Gần "r", uốn lưỡi, không rung'), sound('z', '字', 'zì', 'chữ', 'Đầu lưỡi sát răng, gần "ch" đọc thẳng lưỡi'), sound('c', '次', 'cì', 'lần', 'Như z nhưng bật hơi mạnh'), sound('s', '四', 'sì', 'bốn', 'Như "x" tiếng Việt')] }
];
// #endregion

// #region FINALS
const FINALS = [
  { id: 'fin-1', title: 'Vận mẫu đơn a o e i u ü er', glyph: 'ü', kind: 'sound',
    text: 'ü là âm tiếng Việt không có chữ riêng: đọc "i" rồi tròn môi lại. Sau j, q, x, y thì ü viết thành u.',
    items: [sound('a', '八', 'bā', 'tám', 'Như "a"'), sound('o', '波', 'bō', 'sóng', 'Như "o" tròn môi'), sound('e', '喝', 'hē', 'uống', 'Gần "ơ"'), sound('i', '七', 'qī', 'bảy', 'Như "i"'), sound('u', '书', 'shū', 'sách', 'Như "u"'), sound('ü', '雨', 'yǔ', 'mưa', 'Đọc "i" và tròn môi'), sound('er', '二', 'èr', 'hai', 'Gần "ơ" rồi uốn lưỡi')] },
  { id: 'fin-2', title: 'Vận mẫu ghép ai ei ao ou ia ie iao iu', glyph: 'ai', kind: 'sound',
    text: 'iu viết tắt từ iou, nên vẫn nghe thấy âm "ô" ở giữa.',
    items: [sound('ai', '爱', 'ài', 'yêu', 'Như "ai"'), sound('ei', '黑', 'hēi', 'đen', 'Như "ây"'), sound('ao', '高', 'gāo', 'cao', 'Như "ao"'), sound('ou', '头', 'tóu', 'đầu', 'Như "âu"'), sound('ia', '家', 'jiā', 'nhà', 'Đọc nhanh "i-a"'), sound('ie', '写', 'xiě', 'viết', 'Đọc nhanh "i-ê"'), sound('iao', '小', 'xiǎo', 'nhỏ', 'Đọc nhanh "i-ao"'), sound('iu', '六', 'liù', 'sáu', 'Đọc nhanh "i-âu"')] },
  { id: 'fin-3', title: 'Vận mẫu ghép ua uo uai ui üe', glyph: 'uo', kind: 'sound',
    text: 'ui viết tắt từ uei, nên đọc gần "uây", không đọc là "ui".',
    items: [sound('ua', '花', 'huā', 'hoa', 'Như "oa"'), sound('uo', '多', 'duō', 'nhiều', 'Gần "ua" trong "mua"'), sound('uai', '快', 'kuài', 'nhanh', 'Như "oai"'), sound('ui', '水', 'shuǐ', 'nước', 'Gần "uây"'), sound('üe', '学', 'xué', 'học', 'Đọc nhanh "ü-ê"')] },
  { id: 'fin-4', title: 'Vận mẫu mũi trước, kết thúc bằng n', glyph: 'an', kind: 'sound',
    text: 'Kết thúc bằng n, đầu lưỡi chạm lợi trên. Riêng ian đọc gần "i-en", không đọc "i-an".',
    items: [sound('an', '山', 'shān', 'núi', 'Như "an"'), sound('en', '人', 'rén', 'người', 'Như "ân"'), sound('in', '心', 'xīn', 'tim', 'Như "in"'), sound('ian', '天', 'tiān', 'trời, ngày', 'Gần "i-en"'), sound('uan', '晚', 'wǎn', 'muộn', 'Như "oan"'), sound('un', '春', 'chūn', 'mùa xuân', 'Như "uân"'), sound('üan', '远', 'yuǎn', 'xa', 'Gần "uy-en"'), sound('ün', '云', 'yún', 'mây', 'Đọc "in" và tròn môi')] },
  { id: 'fin-5', title: 'Vận mẫu mũi sau, kết thúc bằng ng', glyph: 'ang', kind: 'sound',
    text: 'Kết thúc bằng ng, âm vang ở phía sau miệng. Hãy so với bài trước: an – ang, en – eng, in – ing.',
    items: [sound('ang', '上', 'shàng', 'trên', 'Như "ang"'), sound('eng', '冷', 'lěng', 'lạnh', 'Như "âng"'), sound('ing', '听', 'tīng', 'nghe', 'Gần "ing"'), sound('ong', '中', 'zhōng', 'giữa', 'Như "ung"'), sound('iang', '想', 'xiǎng', 'nghĩ, muốn', 'Đọc nhanh "i-ang"'), sound('uang', '黄', 'huáng', 'màu vàng', 'Như "oang"'), sound('iong', '用', 'yòng', 'dùng', 'Đọc nhanh "i-ung"')] }
];
// #endregion

// #region TONE CHANGES
const SANDHI = [
  { id: 'san-1', title: 'Hai thanh 3 đi liền nhau', glyph: '你', kind: 'read',
    text: 'Khi hai thanh 3 đứng cạnh nhau, chữ đầu đọc thành thanh 2. Sách vẫn ghi dấu gốc; pinyin ở đây là cách đọc thật.',
    items: [read('你好', 'ní hǎo', 'xin chào', 'Sách ghi nǐ hǎo', 'nǐ hǎo', 'nì hǎo'), read('很好', 'hén hǎo', 'rất tốt', 'Sách ghi hěn hǎo', 'hěn hǎo', 'hèn hǎo'), read('可以', 'kéyǐ', 'có thể', 'Sách ghi kěyǐ', 'kěyǐ', 'kèyǐ'), read('水果', 'shuíguǒ', 'hoa quả', 'Sách ghi shuǐguǒ', 'shuǐguǒ', 'shuìguǒ'), read('手表', 'shóubiǎo', 'đồng hồ đeo tay', 'Sách ghi shǒubiǎo', 'shǒubiǎo', 'shòubiǎo')] },
  { id: 'san-2', title: 'Biến điệu của 一', glyph: '一', kind: 'read',
    text: '一 đứng riêng hoặc chỉ thứ tự đọc yī. Trước thanh 4 đọc yí. Trước thanh 1, 2, 3 đọc yì.',
    items: [read('一个', 'yí gè', 'một cái', 'Trước thanh 4', 'yī gè', 'yì gè'), read('一样', 'yíyàng', 'giống nhau', 'Trước thanh 4', 'yīyàng', 'yìyàng'), read('一天', 'yì tiān', 'một ngày', 'Trước thanh 1', 'yī tiān', 'yí tiān'), read('一年', 'yì nián', 'một năm', 'Trước thanh 2', 'yī nián', 'yí nián'), read('一起', 'yìqǐ', 'cùng nhau', 'Trước thanh 3', 'yīqǐ', 'yíqǐ'), read('第一', 'dì yī', 'thứ nhất', 'Chỉ thứ tự', 'dì yí', 'dì yì')] },
  { id: 'san-3', title: 'Biến điệu của 不', glyph: '不', kind: 'read',
    text: '不 bình thường đọc bù. Chỉ khi đứng trước thanh 4 mới đọc bú.',
    items: [read('不是', 'bú shì', 'không phải', 'Trước thanh 4', 'bù shì', 'bǔ shì'), read('不对', 'bú duì', 'không đúng', 'Trước thanh 4', 'bù duì', 'bǔ duì'), read('不去', 'bú qù', 'không đi', 'Trước thanh 4', 'bù qù', 'bǔ qù'), read('不喝', 'bù hē', 'không uống', 'Trước thanh 1', 'bú hē', 'bǔ hē'), read('不来', 'bù lái', 'không đến', 'Trước thanh 2', 'bú lái', 'bǔ lái'), read('不好', 'bù hǎo', 'không tốt', 'Trước thanh 3', 'bú hǎo', 'bǔ hǎo')] },
  { id: 'san-4', title: 'Âm uốn lưỡi 儿', glyph: '儿', kind: 'read',
    text: '儿 gắn vào cuối chữ trước, không thành âm tiết riêng: chỉ cần uốn lưỡi ở cuối. Cách đọc này phổ biến ở miền Bắc Trung Quốc.',
    items: [read('哪儿', 'nǎr', 'ở đâu', '', 'nǎ ér', 'nàr'), read('那儿', 'nàr', 'ở kia', '', 'nà ér', 'nǎr'), read('这儿', 'zhèr', 'ở đây', '', 'zhè ér', 'zhér'), read('玩儿', 'wánr', 'chơi', '', 'wán ér', 'wǎnr'), read('一点儿', 'yìdiǎnr', 'một chút', '一 đứng trước thanh 3', 'yīdiǎn ér', 'yídiǎnr')] }
];
// #endregion

// #region STROKES
const STROKE = [
  { id: 'str-1', title: '8 nét cơ bản', glyph: '永', kind: 'mean',
    text: 'Chữ Hán nào cũng ghép từ các nét này. Nhớ tên và hướng đi của nét thì viết chữ mới sẽ nhanh hơn.',
    items: [word('横', 'héng', 'nét ngang', 'Trái sang phải, như trong 一'), word('竖', 'shù', 'nét sổ', 'Trên xuống dưới, như trong 十'), word('撇', 'piě', 'nét phẩy', 'Từ trên vuốt xuống trái, như trong 人'), word('捺', 'nà', 'nét mác', 'Từ trên vuốt xuống phải, như trong 大'), word('点', 'diǎn', 'nét chấm', 'Như trong 六'), word('提', 'tí', 'nét hất', 'Hất từ dưới trái lên phải, như trong 打'), word('折', 'zhé', 'nét gập', 'Đổi hướng giữa nét, như trong 口'), word('钩', 'gōu', 'nét móc', 'Móc ở cuối nét, như trong 小')] },
  { id: 'str-2', title: '7 quy tắc thứ tự nét', glyph: '国', kind: 'write',
    text: 'Bấm vào chữ để xem cách viết. Phần kiểm tra sẽ cho bạn tự viết bằng ngón tay.',
    items: [word('十', 'shí', 'mười', 'Ngang trước, sổ sau'), word('人', 'rén', 'người', 'Phẩy trước, mác sau'), word('三', 'sān', 'ba', 'Trên trước, dưới sau'), word('川', 'chuān', 'sông', 'Trái trước, phải sau'), word('月', 'yuè', 'mặt trăng', 'Ngoài trước, trong sau'), word('国', 'guó', 'đất nước', 'Vào trong trước, đóng khung sau'), word('小', 'xiǎo', 'nhỏ', 'Giữa trước, hai bên sau')] }
];
// #endregion

// #region RADICALS
const RAD = [
  ['Con người', '人', [rad('人 亻', 'rén', 'NHÂN', 'người', '你 bạn'), rad('女', 'nǚ', 'NỮ', 'phụ nữ', '妈 mẹ'), rad('子', 'zǐ', 'TỬ', 'con', '学 học'), rad('口', 'kǒu', 'KHẨU', 'miệng', '吃 ăn'), rad('手 扌', 'shǒu', 'THỦ', 'tay', '打 đánh'), rad('足', 'zú', 'TÚC', 'chân', '跑 chạy'), rad('目', 'mù', 'MỤC', 'mắt', '看 nhìn'), rad('耳', 'ěr', 'NHĨ', 'tai', '聊 trò chuyện'), rad('心 忄', 'xīn', 'TÂM', 'tim, lòng', '想 nghĩ'), rad('身', 'shēn', 'THÂN', 'thân mình', '躺 nằm')]],
  ['Hành động', '走', [rad('力', 'lì', 'LỰC', 'sức lực', '加 thêm'), rad('又', 'yòu', 'HỰU', 'lại, bàn tay', '友 bạn'), rad('寸', 'cùn', 'THỐN', 'tấc', '对 đúng'), rad('走', 'zǒu', 'TẨU', 'đi, chạy', '起 dậy'), rad('辶', 'chuò', 'SƯỚC', 'bước đi, di chuyển', '这 này', '辍'), rad('彳', 'chì', 'XÍCH', 'bước ngắn', '很 rất', '斥'), rad('立', 'lì', 'LẬP', 'đứng', '站 đứng'), rad('见', 'jiàn', 'KIẾN', 'nhìn thấy', '觉 cảm thấy'), rad('言 讠', 'yán', 'NGÔN', 'lời nói', '说 nói'), rad('肉 月', 'ròu', 'NHỤC', 'thịt, cơ thể', '脸 mặt')]],
  ['Thiên nhiên', '日', [rad('日', 'rì', 'NHẬT', 'mặt trời, ngày', '明 sáng'), rad('月', 'yuè', 'NGUYỆT', 'mặt trăng, tháng', '期 kỳ hạn'), rad('水 氵', 'shuǐ', 'THỦY', 'nước', '河 sông'), rad('冫', 'bīng', 'BĂNG', 'băng, lạnh', '冷 lạnh', '冰'), rad('火 灬', 'huǒ', 'HỎA', 'lửa', '热 nóng'), rad('土', 'tǔ', 'THỔ', 'đất', '地 đất'), rad('山', 'shān', 'SƠN', 'núi', '岛 đảo'), rad('石', 'shí', 'THẠCH', 'đá', '碗 bát'), rad('雨', 'yǔ', 'VŨ', 'mưa', '雪 tuyết'), rad('风', 'fēng', 'PHONG', 'gió', '飘 bay trong gió')]],
  ['Cây cỏ và màu sắc', '木', [rad('木', 'mù', 'MỘC', 'cây, gỗ', '树 cây'), rad('艹', 'cǎo', 'THẢO', 'cỏ', '茶 trà', '草'), rad('竹 ⺮', 'zhú', 'TRÚC', 'tre', '笔 bút'), rad('禾', 'hé', 'HÒA', 'cây lúa', '秋 mùa thu'), rad('米', 'mǐ', 'MỄ', 'gạo', '糖 đường'), rad('田', 'tián', 'ĐIỀN', 'ruộng', '男 nam'), rad('青', 'qīng', 'THANH', 'màu xanh', '静 yên tĩnh'), rad('白', 'bái', 'BẠCH', 'màu trắng', '的 của'), rad('黑', 'hēi', 'HẮC', 'màu đen', '默 im lặng'), rad('小', 'xiǎo', 'TIỂU', 'nhỏ', '少 ít')]],
  ['Động vật', '马', [rad('犬 犭', 'quǎn', 'KHUYỂN', 'chó, thú', '狗 chó'), rad('牛 牜', 'niú', 'NGƯU', 'bò, trâu', '物 đồ vật'), rad('羊', 'yáng', 'DƯƠNG', 'dê, cừu', '美 đẹp'), rad('马', 'mǎ', 'MÃ', 'ngựa', '骑 cưỡi'), rad('鸟', 'niǎo', 'ĐIỂU', 'chim', '鸡 gà'), rad('鱼', 'yú', 'NGƯ', 'cá', '鲜 tươi'), rad('虫', 'chóng', 'TRÙNG', 'sâu bọ', '虾 tôm'), rad('豸', 'zhì', 'TRĨ', 'thú săn mồi', '豹 báo', '治'), rad('贝', 'bèi', 'BỐI', 'vỏ sò, tiền', '贵 đắt'), rad('羽', 'yǔ', 'VŨ', 'lông chim', '翅 cánh')]],
  ['Đồ dùng', '车', [rad('刀 刂', 'dāo', 'ĐAO', 'dao', '别 đừng'), rad('衣 衤', 'yī', 'Y', 'quần áo', '裙 váy'), rad('巾', 'jīn', 'CÂN', 'khăn', '帽 mũ'), rad('糸 纟', 'mì', 'MỊCH', 'sợi tơ', '红 đỏ', '密'), rad('食 饣', 'shí', 'THỰC', 'ăn, thức ăn', '饭 cơm'), rad('金 钅', 'jīn', 'KIM', 'kim loại, vàng', '钱 tiền'), rad('车', 'chē', 'XA', 'xe', '辆 chiếc (xe)'), rad('舟', 'zhōu', 'CHU', 'thuyền', '船 tàu thuyền'), rad('皿', 'mǐn', 'MÃNH', 'bát đĩa', '盘 đĩa', '敏'), rad('酉', 'yǒu', 'DẬU', 'bình rượu', '酒 rượu', '有')]],
  ['Nhà cửa', '门', [rad('宀', 'mián', 'MIÊN', 'mái nhà', '家 nhà', '棉'), rad('门', 'mén', 'MÔN', 'cửa', '间 gian phòng'), rad('广', 'guǎng', 'NGHIỄM', 'nhà rộng', '店 cửa hàng'), rad('户', 'hù', 'HỘ', 'cửa một cánh', '房 phòng'), rad('囗', 'wéi', 'VI', 'vây quanh', '国 đất nước', '围'), rad('穴', 'xué', 'HUYỆT', 'hang, lỗ', '空 trống'), rad('厂', 'chǎng', 'HÁN', 'sườn núi', '厅 sảnh'), rad('阝', 'fù', 'PHỤ', 'gò đất (bên trái chữ)', '院 sân, viện', '父'), rad('工', 'gōng', 'CÔNG', 'công việc, thợ', '左 bên trái'), rad('里', 'lǐ', 'LÝ', 'dặm, bên trong', '重 nặng')]],
  ['Công cụ và nghi lễ', '弓', [rad('弓', 'gōng', 'CUNG', 'cây cung', '张 tờ, tấm'), rad('戈', 'gē', 'QUA', 'giáo mác', '我 tôi'), rad('斤', 'jīn', 'CÂN', 'rìu, cân', '新 mới'), rad('攵', 'pū', 'PHỘC', 'đánh nhẹ', '教 dạy', '扑'), rad('殳', 'shū', 'THÙ', 'gậy dài', '段 đoạn', '书'), rad('矢', 'shǐ', 'THỈ', 'mũi tên', '短 ngắn'), rad('网 罒', 'wǎng', 'VÕNG', 'lưới', '罗 lưới bắt chim'), rad('示 礻', 'shì', 'THỊ', 'thờ cúng', '祝 chúc'), rad('玉 王', 'yù', 'NGỌC', 'đá quý', '球 quả bóng'), rad('页', 'yè', 'HIỆT', 'đầu, trang giấy', '题 đề bài')]],
  ['Số và hình dạng', '大', [rad('一', 'yī', 'NHẤT', 'một', '七 bảy'), rad('二', 'èr', 'NHỊ', 'hai', '五 năm'), rad('八', 'bā', 'BÁT', 'tám', '公 chung'), rad('十', 'shí', 'THẬP', 'mười', '千 nghìn'), rad('大', 'dà', 'ĐẠI', 'to lớn', '太 quá'), rad('夕', 'xī', 'TỊCH', 'chiều tối', '多 nhiều'), rad('止', 'zhǐ', 'CHỈ', 'dừng lại', '步 bước'), rad('方', 'fāng', 'PHƯƠNG', 'vuông, phương hướng', '旅 du lịch'), rad('比', 'bǐ', 'TỶ', 'so sánh', '毕 kết thúc'), rad('士', 'shì', 'SĨ', 'học trò', '声 âm thanh')]],
  ['Cơ thể và sức khỏe', '皮', [rad('疒', 'nè', 'NẠCH', 'bệnh tật', '病 bệnh', '讷'), rad('老 耂', 'lǎo', 'LÃO', 'già', '考 thi'), rad('父', 'fù', 'PHỤ', 'cha', '爸 bố'), rad('尸', 'shī', 'THI', 'thân người', '屋 nhà'), rad('歹', 'dǎi', 'ĐÃI', 'xấu, chết', '死 chết'), rad('欠', 'qiàn', 'KHIẾM', 'thiếu, há miệng', '歌 bài hát'), rad('舌', 'shé', 'THIỆT', 'lưỡi', '甜 ngọt'), rad('齿', 'chǐ', 'XỈ', 'răng', '龄 tuổi'), rad('骨', 'gǔ', 'CỐT', 'xương', '骼 bộ xương'), rad('皮', 'pí', 'BÌ', 'da', '皱 nhăn')]]
].map(([name, glyph, items], i) => ({ id: `rad-${i + 1}`, title: `Bộ thủ: ${name.toLowerCase()}`, glyph, kind: 'mean', text: 'Bộ thủ gợi ý nghĩa của chữ. Nhớ bộ thủ thì đoán được nghĩa của nhiều chữ chưa học.', items }));
// #endregion

// #region ALL LESSONS
export const GROUPS = [['Thanh điệu', TONES], ['Thanh mẫu', INITIALS], ['Vận mẫu', FINALS], ['Biến điệu', SANDHI], ['Nét chữ', STROKE], ['100 bộ thủ', RAD]];
export const LESSONS = GROUPS.flatMap((g) => g[1]);
export const IDS = LESSONS.map((l) => l.id);
// #endregion
