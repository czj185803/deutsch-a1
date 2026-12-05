// 閱讀理解短文：題目與選項用中文，專測文意理解（主旨／細節／推論）
// 格式：{ t: 德文短文, q: [[題目, [選項…], 正確選項索引], …] }
export const READS = [
  { t: 'Das ist meine Familie. Mein Bruder heißt Tom und meine Schwester heißt Anna. Meine Eltern leben in Berlin. Ich bin verheiratet und habe zwei Kinder.',
    q: [['這段文章主要在介紹什麼？', ['我的家人', '我的工作', '我的假期'], 0], ['說話的人有幾個小孩？', ['一個', '兩個', '三個'], 1], ['從文章可以知道說話的人？', ['已婚', '單身', '沒有兄弟姊妹'], 0]] },
  { t: 'Zum Frühstück esse ich Brot mit Butter. Ich trinke Kaffee mit Milch. Mittags esse ich gern Fisch und Reis. Fleisch mag ich nicht.',
    q: [['這段文章主要在說什麼？', ['說話者的飲食習慣', '一份食譜', '餐廳廣告'], 0], ['早餐喝什麼？', ['加牛奶的咖啡', '茶', '水'], 0], ['說話者不喜歡吃什麼？', ['肉', '魚', '米飯'], 0]] },
  { t: 'Wir haben eine neue Wohnung. Die Küche ist klein, aber das Zimmer ist groß. Es gibt auch einen Balkon. Die Miete ist 600 Euro.',
    q: [['這段文章主要在說什麼？', ['介紹新家', '找工作', '旅行計畫'], 0], ['哪個空間比較大？', ['房間', '廚房', '陽台'], 0], ['關於這間公寓，何者正確？', ['有陽台', '沒有廚房', '房租是 60 歐元'], 0]] },
  { t: 'Ich fahre nach München. Zuerst gehe ich zum Bahnhof und kaufe eine Fahrkarte. Der Zug fährt um zwölf Uhr ab. Dann nehme ich ein Taxi zum Hotel.',
    q: [['這段文章主要在說什麼？', ['一趟前往慕尼黑的旅程', '一次購物', '一場考試'], 0], ['說話者先做什麼？', ['去車站買票', '搭計程車', '去旅館'], 0], ['說話者最後怎麼去旅館？', ['搭計程車', '搭飛機', '走路'], 0]] },
  { t: 'Die Jacke ist sehr teuer. Sie kostet 80 Euro. Die Hose ist billig, nur 15 Euro. Ich habe wenig Geld. Ich bezahle bar.',
    q: [['這段文章主要在說什麼？', ['比較兩件衣服的價格並付款', '介紹天氣', '邀請朋友'], 0], ['哪一件比較便宜？', ['褲子', '外套', '一樣貴'], 0], ['說話者可能會買哪一件？為什麼？', ['褲子，因為錢不多', '外套，因為喜歡', '都不買，因為天氣冷'], 0]] },
  { t: 'Hallo, ich heiße Lara. Ich bin 22 Jahre alt und komme aus Wien. Ich studiere in Berlin. Am Wochenende besuche ich oft meine Eltern.',
    q: [['這段文章是什麼類型？', ['自我介紹', '商店廣告', '火車時刻表'], 0], ['Lara 在哪裡讀書？', ['柏林', '維也納', '慕尼黑'], 0], ['Lara 週末常做什麼？', ['拜訪父母', '去上班', '去游泳'], 0]] },
  { t: 'Achtung! Heute fährt der Bus nicht. Der Zug fährt auch später. Bitte nehmen Sie ein Taxi oder gehen Sie zu Fuß.',
    q: [['這段文章是什麼？', ['交通異常的通知', '餐廳菜單', '生日邀請'], 0], ['今天哪種交通工具不行駛？', ['公車', '計程車', '步行'], 0], ['通知建議乘客怎麼做？', ['搭計程車或走路', '在家等', '買新車票'], 0]] },
  { t: 'Liebe Anna, am Samstag mache ich eine Party. Sie beginnt um acht Uhr. Bring bitte etwas zu trinken mit. Ich freue mich auf dich! Tim',
    q: [['這是什麼？', ['派對邀請', '請假通知', '租房廣告'], 0], ['派對幾點開始？', ['八點', '六點', '十點'], 0], ['Anna 被要求帶什麼？', ['飲料', '蛋糕', '鑰匙'], 0]] },
  { t: 'Das Wetter ist heute schön. Die Sonne scheint, aber es ist kalt. Wir gehen im Park spazieren. Danach trinken wir Tee im Café.',
    q: [['這段文章主要在說什麼？', ['今天的天氣與活動', '醫院預約', '購物清單'], 0], ['今天天氣如何？', ['晴朗但很冷', '下雨又很熱', '下雪'], 0], ['散步之後做什麼？', ['在咖啡館喝茶', '回家睡覺', '去電影院'], 0]] },
  { t: 'Praxis Dr. Klein: Montag bis Freitag von 8 bis 12 Uhr geöffnet. Am Mittwoch ist die Praxis geschlossen. Bitte rufen Sie vorher an und machen Sie einen Termin.',
    q: [['這段文字主要提供什麼資訊？', ['診所營業與預約方式', '旅館廣告', '課程表'], 0], ['星期三的情況是？', ['診所休息', '只看診到中午', '延長營業'], 0], ['看診前應該怎麼做？', ['先打電話預約', '直接前往', '寄傳真'], 0]] },
];
