import type { RawLevelContent } from './types';
import { essay, fill, listen, order, readSet, s, translation } from './types';

export const hsk2Content: RawLevelContent = {
  vocab: [
    s(
      'Chọn từ thích hợp: 我每天早上七点 ____，然后吃早饭。',
      ['睡觉', '起床', '休息', '回家'],
      1,
      '起床 (qǐchuáng) = thức dậy, ra khỏi giường. 睡觉 = ngủ.',
    ),
    s(
      'Từ nào trái nghĩa với “便宜” (rẻ)?',
      ['少', '慢', '贵', '新'],
      2,
      '便宜 (piányi) rẻ >< 贵 (guì) đắt.',
    ),
    s(
      'Chọn từ thích hợp: 他感冒了，____ 今天没来上课。',
      ['但是', '所以', '因为', '虽然'],
      1,
      'Vế trước là nguyên nhân, vế sau là kết quả nên dùng 所以 (suǒyǐ) = vì vậy.',
    ),
    s(
      'Chọn từ thích hợp: 这家饭馆的菜很好吃，____ 有点贵。',
      ['因为', '所以', '但是', '不但'],
      2,
      '但是 (dànshì) = nhưng, biểu thị ý chuyển ngoặt: ngon nhưng hơi đắt.',
    ),
    s(
      'Chọn từ thích hợp: 我姐姐 ____ 我大三岁。',
      ['跟', '比', '和', '像'],
      1,
      'Câu so sánh với 比: A + 比 + B + tính từ. 姐姐比我大三岁 = chị gái lớn hơn tôi ba tuổi.',
    ),
    s(
      'Chọn từ thích hợp: 我从来没 ____ 过长城。',
      ['到', '来', '去', '走'],
      2,
      'Cụm 去过 diễn tả đã từng đến một nơi nào đó. 长城 (Chángchéng) = Vạn Lý Trường Thành.',
    ),
    s(
      'Chọn từ thích hợp: 明天可能要下雨，你 ____ 忘了带伞。',
      ['不', '没', '别', '最'],
      2,
      '别 (bié) = đừng, dùng để khuyên bảo: 你别忘了带伞 = bạn đừng quên mang ô nhé.',
    ),
    s(
      '“安静” có nghĩa là gì?',
      ['ồn ào', 'yên tĩnh', 'sạch sẽ', 'đông đúc'],
      1,
      '安静 (ānjìng) = yên tĩnh, yên lặng.',
    ),
  ],
  grammar: [
    s(
      'Chọn từ đúng: 他 ____ 看书呢，我们小声一点儿。',
      ['已经', '正在', '常常', '一起'],
      1,
      '正在 + động từ + 呢 diễn tả hành động đang diễn ra: 他正在看书呢.',
    ),
    s(
      'Chọn từ đúng: 我 ____ 去过上海两次。',
      ['正在', '一起', '已经', '非常'],
      2,
      '已经…过 diễn tả việc đã xảy ra (ít nhất một lần) tính đến hiện tại.',
    ),
    s(
      'Chọn từ đúng: 他跑得比我 ____。',
      ['很快', '太快', '快', '快了'],
      2,
      'Sau 得 trong câu so sánh 比 dùng tính từ đơn: 跑得比我快 (chạy nhanh hơn tôi). Không thêm 很/太/了.',
    ),
    s(
      'Chọn từ đúng: 因为今天下雨，____ 我们没去公园。',
      ['但是', '所以', '因为', '而且'],
      1,
      'Cặp liên từ 因为…所以… = bởi vì… nên…',
    ),
    fill(
      'Điền một chữ Hán: 你 ____ 经去过北京吗？——去过一次。',
      ['已'],
      '已经 (yǐjing) = đã. 你已经去过北京吗？Bạn đã từng đi Bắc Kinh chưa?',
    ),
    fill(
      'Điền một chữ Hán: 你吃 ____ 饭了吗？',
      ['过'],
      'Câu hỏi trải nghiệm: 你吃过饭了吗？Bạn ăn cơm chưa?',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['我', '想', '和你', '一起', '去', '公园', '。'],
      '我想和你一起去公园。Tôi muốn cùng bạn đi công viên.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['这', '件', '衣服', '比', '那件', '便宜', '。'],
      '这件衣服比那件便宜。Chiếc áo này rẻ hơn chiếc kia.',
    ),
  ],
  listening: [
    listen(
      '男：今天天气怎么样？\n女：昨天很冷，今天比昨天暖和一点儿。',
      'Thời tiết hôm nay thế nào?',
      ['Ấm hơn hôm qua một chút', 'Lạnh hơn hôm qua', 'Lạnh như hôm qua', 'Rất nóng'],
      0,
      '今天比昨天暖和一点儿 = hôm nay ấm hơn hôm qua một chút.',
    ),
    listen(
      '女：你周末通常做什么？\n男：我常常和朋友一起踢足球。',
      'Cuối tuần người nam thường làm gì?',
      ['Ở nhà xem tivi', 'Cùng bạn đá bóng', 'Cùng bạn chơi bóng rổ', 'Đi bơi'],
      1,
      '踢足球 (tī zúqiú) = đá bóng. 和朋友一起 = cùng bạn bè.',
    ),
    listen(
      '男：请问，去火车站怎么走？\n女：一直往前走，在银行旁边。',
      'Ga tàu ở đâu?',
      ['Bên cạnh ngân hàng', 'Bên cạnh trường học', 'Trong cửa hàng', 'Trước bệnh viện'],
      1,
      '在银行旁边 = ở bên cạnh ngân hàng.',
    ),
    listen(
      '女：你吃过越南菜吗？\n男：吃过，我觉得很好吃。',
      'Người nam nghĩ món ăn Việt Nam thế nào?',
      ['Rất ngon', 'Không ngon', 'Chưa từng ăn', 'Quá đắt'],
      0,
      '我觉得很好吃 = tôi thấy rất ngon.',
    ),
    listen(
      '男：你怎么了？\n女：我有点儿头疼，可能感冒了。',
      'Cô gái bị làm sao?',
      ['Hơi đau đầu', 'Bị sốt', 'Đau bụng', 'Đau răng'],
      0,
      '有点儿头疼 = hơi đau đầu; 可能感冒了 = có thể bị cảm.',
    ),
    listen(
      '女：这件衬衫多少钱？\n男：一百二十块。',
      'Chiếc sơ mi giá bao nhiêu?',
      ['120 tệ', '102 tệ', '200 tệ', '100 tệ'],
      0,
      '一百二十块 = 120 đồng Nhân dân tệ.',
    ),
  ],
  reading: [
    readSet(
      'Thông báo',
      '通知：明天上午八点在学校门口集合，我们去公园春游。请大家带好水和帽子。',
      [
        {
          prompt: 'Ngày mai mấy giờ tập trung?',
          options: ['8 giờ sáng', '8 giờ tối', '7 giờ sáng', '9 giờ sáng'],
          answer: 0,
          explanation: '上午八点 = 8 giờ sáng; 集合 = tập trung.',
        },
        {
          prompt: 'Mọi người sẽ đi đâu?',
          options: ['Công viên', 'Trường học', 'Cửa hàng', 'Bệnh viện'],
          answer: 0,
          explanation: '我们去公园春游 = chúng ta đi công viên dã ngoại mùa xuân.',
        },
      ],
    ),
    readSet(
      'Cuối tuần của hai người bạn',
      '小云：周末你想去哪儿？\n大卫：我想去书店买词典。你呢？\n小云：我想去超市买水果。',
      [
        {
          prompt: 'David muốn mua gì?',
          options: ['Từ điển', 'Hoa quả', 'Sách giáo khoa', 'Quần áo'],
          answer: 0,
          explanation: '去书店买词典 = đến hiệu sách mua từ điển.',
        },
        {
          prompt: 'Tiểu Vân muốn đi đâu?',
          options: ['Siêu thị', 'Hiệu sách', 'Công viên', 'Nhà hàng'],
          answer: 0,
          explanation: '我想去超市买水果 = tôi muốn đến siêu thị mua hoa quả.',
        },
      ],
    ),
    readSet(
      'Công viên gần nhà',
      '我家附近有一个小公园。每天晚饭后，我和爸爸常常去那儿散步。公园里有很多树和花，空气很好。',
      [
        {
          prompt: 'Sau bữa tối, tác giả thường làm gì?',
          options: ['Cùng bố đi dạo', 'Ở nhà xem tivi', 'Đi siêu thị mua đồ', 'Đọc sách ở thư viện'],
          answer: 0,
          explanation: '每天晚饭后，我和爸爸常常去那儿散步 = mỗi tối sau bữa cơm, tôi và bố thường đến đó đi dạo.',
        },
        {
          prompt: 'Trong công viên có gì?',
          options: ['Nhiều cây và hoa', 'Nhiều cửa hàng', 'Nhiều ô tô', 'Nhiều học sinh'],
          answer: 0,
          explanation: '公园里有很多树和花 = trong công viên có nhiều cây và hoa.',
        },
      ],
    ),
  ],
  writing: [
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['你', '想', '和', '我', '一起', '去', '书店', '吗', '？'],
      '你想和我一起去书店吗？Bạn có muốn cùng tôi đến hiệu sách không?',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['妹妹', '今天', '穿', '了', '一件', '红', '裙子', '。'],
      '妹妹今天穿了一件红裙子。Hôm nay em gái mặc một chiếc váy đỏ.',
    ),
    translation({
      prompt: 'Dịch sang tiếng Trung: “Cuối tuần tôi muốn cùng bạn bè đi xem phim.”',
      keywords: [
        { label: 'cuối tuần', any: ['周末', '礼拜天', '星期天'] },
        { label: 'muốn', any: ['想', '要'] },
        { label: 'bạn bè', any: ['朋友', '同学'] },
        { label: 'cùng nhau', any: ['一起'] },
        { label: 'xem phim', any: ['看电影', '看个电影', '看一部电影'] },
      ],
      patterns: [
        { label: '想 / 要 + động từ', parts: [['想', '要']] },
        { label: '一起 + động từ', parts: [['一起']] },
        { label: '看 + 电影', parts: [['看'], ['电影']] },
      ],
      minChars: 8,
      idealChars: 14,
      sampleAnswer: '周末我想和朋友一起去看电影。',
      explanation: 'Trật tự: chủ ngữ + 想 + 和 + người + 一起 + 去 + 看电影. 和…一起 = cùng với…',
    }),
    essay({
      prompt: 'Viết 4–5 câu kể về một ngày cuối tuần của bạn: thời tiết, hoạt động và cảm giác của bạn.',
      keywords: [
        { label: 'cuối tuần', any: ['周末', '星期六', '星期天', '礼拜六', '礼拜天'] },
        {
          label: 'hoạt động',
          any: ['打篮球', '篮球', '踢足球', '足球', '看电影', '看书', '逛街', '爬山', '跑步', '游泳', '唱歌', '跳舞', '画画', '散步', '运动', '公园', '超市', '饭馆', '图书馆', '学习', '复习', '做作业', '玩游戏', '听音乐'],
        },
        { label: 'cảm giác', any: ['高兴', '快乐', '开心', '累', '舒服', '有意思', '难忘', '不错', '好玩'] },
      ],
      patterns: [
        { label: 'Cấu trúc 和/跟…一起', parts: [['和', '跟', '与'], ['一起']] },
        { label: 'Cấu trúc 因为…所以…', parts: [['因为'], ['所以']] },
      ],
      connectors: ['因为', '所以', '然后', '后来', '还', '也', '但是', '不过', '先', '接着', '最后'],
      minChars: 40,
      idealChars: 70,
      minSentences: 4,
      sampleAnswer: '周末天气很好。上午我和朋友一起去公园打篮球。中午我们吃了一些越南菜，味道不错。下午因为下雨，所以我们在家看电影。这个周末我过得很快乐。',
      explanation: 'Bài mẫu dùng 和…一起 để nối hoạt động với bạn bè, 因为…所以… để giải thích, và kết thúc bằng cảm nghĩ. Hãy chú ý dùng dấu câu tiếng Trung.',
    }),
  ],
};
