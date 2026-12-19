import type { RawLevelContent } from './types';
import { essay, fill, listen, order, readSet, s, translation } from './types';

export const hsk1Content: RawLevelContent = {
  vocab: [
    s(
      'Chọn từ thích hợp điền vào chỗ trống: 我 ____ 学生。',
      ['是', '有', '在', '会'],
      0,
      'Câu giới thiệu dùng 是: 我是学生。/ Wǒ shì xuésheng. / Tôi là học sinh.',
    ),
    s(
      '“老师” có nghĩa là gì?',
      ['giáo viên', 'học sinh', 'bác sĩ', 'bạn bè'],
      0,
      '老师 (lǎoshī) = giáo viên; 学生 (xuéshēng) = học sinh.',
    ),
    s(
      'Chọn từ thích hợp: 今天天气很 ____，我想喝水。',
      ['热', '冷', '大', '好'],
      0,
      'Trời nóng nên “muốn uống nước”: 热 (rè) = nóng.',
    ),
    s(
      'Chọn từ thích hợp: 我 ____ 一本书。',
      ['有', '是', '在', '会'],
      0,
      '有 (yǒu) diễn tả sở hữu: 我有一本书。Tôi có một quyển sách.',
    ),
    s(
      'Từ nào trái nghĩa với “大” (to, lớn)?',
      ['小', '多', '少', '好'],
      0,
      '大 (dà) to/lớn >< 小 (xiǎo) nhỏ/bé.',
    ),
    s(
      'Chọn từ thích hợp: 妈妈在 ____ 里做饭。',
      ['家', '学校', '飞机', '书'],
      0,
      '在家里做饭 = nấu cơm ở nhà. 家 (jiā) = nhà.',
    ),
    s(
      'Khi ai đó nói “谢谢” với bạn, bạn nên đáp lại thế nào cho lịch sự?',
      ['不客气', '对不起', '没关系', '再见'],
      0,
      '不客气 (bú kèqi) = không có gì, dùng để đáp lại lời cảm ơn. 对不起 dùng để xin lỗi.',
    ),
    s(
      'Chọn từ thích hợp: 我想喝一杯 ____。',
      ['茶', '书', '电视', '电脑'],
      0,
      '茶 (chá) = trà, có thể uống. 书, 电视, 电脑 không thể uống.',
    ),
  ],
  grammar: [
    s(
      'Chọn từ đúng: 你 ____ 什么名字？',
      ['叫', '是', '有', '在'],
      0,
      'Hỏi tên dùng 叫: 你叫什么名字？Bạn tên là gì?',
    ),
    s(
      'Chọn từ đúng: 他 ____ 我的好朋友。',
      ['是', '有', '在', '会'],
      0,
      'Câu định nghĩa/giới thiệu: 他是我的好朋友。Anh ấy là bạn tốt của tôi.',
    ),
    s(
      'Chọn từ đúng: 我 ____ 中国人，我是越南人。',
      ['不', '没', '很', '太'],
      0,
      'Phủ định của 是 là 不是: 我不是中国人。',
    ),
    s(
      'Chọn từ đúng: 他 ____ 家吗？',
      ['在', '是', '有', '会'],
      0,
      '在 + nơi chốn diễn tả đang ở đâu: 他在家吗？Anh ấy có ở nhà không?',
    ),
    fill(
      'Điền một chữ Hán vào chỗ trống: 你 ____ 老师吗？——是，我是老师。',
      ['是'],
      'Câu hỏi 是…吗？ dùng để hỏi “có phải… không?”.',
    ),
    fill(
      'Điền một chữ Hán vào chỗ trống: 我喜 ____ 吃苹果。',
      ['欢'],
      '喜欢 (xǐhuan) = thích. 我喜欢吃苹果。Tôi thích ăn táo.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['我', '是', '越南', '人', '。'],
      '我是越南人。/ Wǒ shì Yuènán rén. / Tôi là người Việt Nam.',
      'Câu có cấu trúc: Chủ ngữ + 是 + quốc tịch + 人.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['妈妈', '今天', '在', '家', '看', '电视', '。'],
      '妈妈今天在家看电视。Hôm nay mẹ ở nhà xem tivi.',
    ),
  ],
  listening: [
    listen(
      '女：你好，我叫小丽。你叫什么名字？\n男：我叫大卫。',
      'Người nam tên là gì?',
      ['大卫', '小丽', '小明', '小王'],
      0,
      'Nam giới thiệu: 我叫大卫。Tôi tên là David.',
    ),
    listen(
      '男：今天天气怎么样？\n女：很热。',
      'Hôm nay thời tiết thế nào?',
      ['很热', '很冷', '下雨', '下雪'],
      0,
      '女 nói 很热 (rè) = rất nóng.',
    ),
    listen(
      '女：你几岁了？\n男：我七岁。',
      'Cậu bé bao nhiêu tuổi?',
      ['七岁', '六岁', '八岁', '九岁'],
      0,
      '七岁 (qī suì) = 7 tuổi.',
    ),
    listen(
      '男：你去哪儿？\n女：我去学校。',
      'Cô gái đi đâu?',
      ['学校', '医院', '商店', '家'],
      0,
      '学校 (xuéxiào) = trường học.',
    ),
    listen(
      '女：你想喝什么？\n男：我想喝茶。',
      'Người nam muốn uống gì?',
      ['茶', '水', '咖啡', '果汁'],
      0,
      '茶 (chá) = trà.',
    ),
    listen(
      '男：现在几点？\n女：现在十点。',
      'Bây giờ là mấy giờ?',
      ['十点', '九点', '十一点', '十二点'],
      0,
      '十点 (shí diǎn) = 10 giờ.',
    ),
  ],
  reading: [
    readSet(
      'Hội thoại ở lớp học',
      '小明：你好，李老师！\n李老师：你好，小明。这是你的书吗？\n小明：不是，这是我的电脑。',
      [
        {
          prompt: 'Đây là cái gì?',
          options: ['Máy tính của Tiểu Minh', 'Sách của thầy Lý', 'Sách của Tiểu Minh', 'Máy tính của thầy Lý'],
          answer: 0,
          explanation: 'Tiểu Minh nói: 不是，这是我的电脑。Không phải, đây là máy tính của tôi.',
        },
        {
          prompt: 'Thầy Lý làm nghề gì?',
          options: ['Giáo viên', 'Học sinh', 'Bác sĩ', 'Lái xe'],
          answer: 0,
          explanation: 'Tiểu Minh gọi “李老师” — thầy Lý, và câu “李老师：你好” cho thấy thầy là giáo viên.',
        },
      ],
    ),
    readSet(
      'Lời nhắn',
      '今天下午三点，在学校见。\n——大卫',
      [
        {
          prompt: 'David hẹn gặp lúc mấy giờ?',
          options: ['3 giờ chiều', '3 giờ sáng', '2 giờ chiều', '3 giờ tối muộn'],
          answer: 0,
          explanation: '下午三点 = 3 giờ chiều.',
        },
        {
          prompt: 'Họ gặp nhau ở đâu?',
          options: ['Trường học', 'Nhà', 'Bệnh viện', 'Cửa hàng'],
          answer: 0,
          explanation: '在学校见 = gặp nhau ở trường.',
        },
      ],
    ),
    readSet(
      'Gia đình tôi',
      '我家有四口人：爸爸、妈妈、姐姐和我。爸爸是老师，妈妈在医院工作。我很爱我的家。',
      [
        {
          prompt: 'Gia đình tác giả có mấy người?',
          options: ['4 người', '3 người', '5 người', '2 người'],
          answer: 0,
          explanation: '我家有四口人 = nhà tôi có bốn người.',
        },
        {
          prompt: 'Mẹ làm việc ở đâu?',
          options: ['Bệnh viện', 'Trường học', 'Nhà', 'Cửa hàng'],
          answer: 0,
          explanation: '妈妈在医院工作 = mẹ làm việc ở bệnh viện.',
        },
      ],
    ),
  ],
  writing: [
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['我', '喜欢', '吃', '苹果', '。'],
      '我喜欢吃苹果。Tôi thích ăn táo.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['你', '的', '书', '在', '哪儿', '？'],
      '你的书在哪儿？Sách của bạn ở đâu?',
    ),
    translation({
      prompt: 'Dịch sang tiếng Trung: “Tôi là học sinh. Tôi thích học tiếng Trung.”',
      keywords: [
        { label: 'học sinh', any: ['学生'] },
        { label: 'thích', any: ['喜欢'] },
        { label: 'học', any: ['学习', '学'] },
        { label: 'tiếng Trung', any: ['汉语', '中文', '华语'] },
      ],
      patterns: [
        { label: 'Câu 是', parts: [['是']] },
        { label: 'Cấu trúc 喜欢 + động từ', parts: [['喜欢']] },
      ],
      minChars: 8,
      idealChars: 14,
      sampleAnswer: '我是学生，我喜欢学习汉语。',
      explanation: 'Dùng 是 để giới thiệu (“là”) và 喜欢 + động từ để nói sở thích. Có thể nối hai câu bằng dấu phẩy hoặc dấu chấm.',
    }),
    essay({
      prompt: 'Viết 3–4 câu giới thiệu về bản thân: tên, quốc tịch, nghề nghiệp hoặc việc học, sở thích.',
      keywords: [
        { label: 'tên', any: ['叫', '名字'] },
        {
          label: 'quốc tịch',
          any: ['越南', '中国', '美国', '英国', '法国', '德国', '日本', '韩国', '泰国', '新加坡', '马来西亚', '菲律宾', '印尼', '印度', '澳大利亚', '加拿大', '俄罗斯'],
        },
        { label: 'nghề nghiệp / việc học', any: ['学生', '老师', '医生', '工程师', '工作', '大学', '中学', '小学'] },
        { label: 'sở thích', any: ['喜欢', '爱', '爱好'] },
      ],
      patterns: [
        { label: 'Giới thiệu tên với 叫', parts: [['叫']] },
        { label: 'Câu 是', parts: [['是']] },
        { label: 'Nói sở thích với 喜欢 / 爱', parts: [['喜欢', '爱']] },
      ],
      minChars: 25,
      idealChars: 45,
      minSentences: 3,
      sampleAnswer: '大家好！我叫阿明，我是越南人。我是一名学生，我在大学学习汉语。我喜欢听音乐和打篮球。',
      explanation: 'Bài mẫu lần lượt giới thiệu tên (叫), quốc tịch (是…人), nghề nghiệp/việc học và sở thích (喜欢). Hãy dùng dấu câu tiếng Trung (，。！) và ít nhất 3 câu.',
    }),
  ],
};
