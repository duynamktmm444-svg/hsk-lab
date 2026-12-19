import type { RawLevelContent } from './types';
import { essay, fill, listen, order, readSet, s, translation } from './types';

export const hsk3Content: RawLevelContent = {
  vocab: [
    s(
      'Chọn từ thích hợp: 我们应该 ____ 环境，不乱扔垃圾。',
      ['污染', '保护', '破坏', '浪费'],
      1,
      '保护环境 = bảo vệ môi trường. 污染 (ô nhiễm), 破坏 (phá hoại), 浪费 (lãng phí) đều trái nghĩa với ngữ cảnh.',
    ),
    s(
      'Chọn từ thích hợp: 他学习很 ____，每天都坚持复习。',
      ['粗心', '迟到', '认真', '紧张'],
      2,
      '认真 (rènzhēn) = nghiêm túc, chăm chỉ. 粗心 = cẩu thả; 迟到 = muộn; 紧张 = căng thẳng.',
    ),
    s(
      'Chọn từ thích hợp: 这家店的服务很 ____，客人都很满意。',
      ['安静', '着急', '危险', '热情'],
      3,
      '热情 (rèqíng) = nhiệt tình. Dịch vụ nhiệt tình khiến khách hài lòng.',
    ),
    s(
      'Chọn từ thích hợp: 我昨天睡得太晚，今天早上 ____ 了。',
      ['迟到', '参加', '复习', '锻炼'],
      0,
      '迟到 (chídào) = đến muộn. Ngủ muộn nên sáng nay đến muộn.',
    ),
    s(
      'Từ nào gần nghĩa nhất với “坚持” (kiên trì)?',
      ['停下来', '不放弃', '很努力', '开始做'],
      1,
      '坚持 (jiānchí) = kiên trì, bền bỉ, không bỏ cuộc.',
    ),
    s(
      'Chọn từ thích hợp: 这次比赛我们赢了，大家都很 ____。',
      ['难过', '担心', '无聊', '激动'],
      3,
      '激动 (jīdòng) = phấn khích, xúc động. Thắng trận nên mọi người phấn khích.',
    ),
    s(
      'Chọn từ thích hợp: 妹妹性格很 ____，她喜欢交朋友，也爱参加活动。',
      ['粗心', '活泼', '安静', '骄傲'],
      1,
      '活泼 (huópō) = hoạt bát, năng động; hợp với việc thích kết bạn và tham gia hoạt động.',
    ),
    s(
      'Chọn từ thích hợp: 遇到困难的时候，不要轻言 ____。',
      ['坚持', '放弃', '努力', '参加'],
      1,
      '放弃 (fàngqì) = từ bỏ. 不要轻言放弃 = đừng vội nói lời từ bỏ.',
    ),
  ],
  grammar: [
    s(
      'Chọn từ đúng: 请你 ____ 窗户关上，好吗？',
      ['把', '被', '从', '对'],
      0,
      'Câu chữ 把: 把 + tân ngữ + động từ + bổ ngữ. 把窗户关上 = đóng cửa sổ lại.',
    ),
    s(
      'Chọn từ đúng: 我的自行车 ____ 人借走了。',
      ['把', '对', '被', '向'],
      2,
      'Câu chữ 被 biểu thị bị động: 被人借走了 = bị người ta mượn mất rồi.',
    ),
    s(
      'Chọn từ đúng: 他一边听音乐，____ 做作业。',
      ['然后', '一边', '因为', '虽然'],
      1,
      'Cấu trúc 一边…一边… = vừa… vừa… (hai hành động diễn ra đồng thời).',
    ),
    s(
      'Chọn từ đúng: 他一口气跑 ____ 了山顶。',
      ['完', '好', '到', '懂'],
      2,
      'Bổ ngữ kết quả 到 chỉ việc đạt tới đích: 跑到山顶 = chạy đến đỉnh núi.',
    ),
    fill(
      'Điền một chữ Hán: 天气越来越 ____ 了，我们多穿点儿衣服吧。',
      ['冷', '凉'],
      '越来越 + tính từ = ngày càng… 越来越冷了 = trời ngày càng lạnh.',
    ),
    fill(
      'Điền một chữ Hán: 他跑 ____ 太快，我追不上他。',
      ['得'],
      'Bổ ngữ trạng thái dùng 得: động từ + 得 + bổ ngữ (跑得太快 = chạy quá nhanh).',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['请', '你', '把', '门', '关', '上', '。'],
      '请你把门关上。Hãy đóng cửa lại.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['我', '一', '到', '家', '就', '给', '妈妈', '打电话', '。'],
      '我一到家就给妈妈打电话。Vừa về đến nhà là tôi gọi điện cho mẹ ngay.',
    ),
  ],
  listening: [
    listen(
      '女：你周末去哪儿了？\n男：我和同学去爬山了，虽然很累，但是很开心。',
      'Cuối tuần người nam đã trải qua thế nào?',
      ['Rất mệt nhưng rất vui', 'Rất nhàm chán', 'Rất căng thẳng', 'Không có gì thú vị'],
      0,
      '虽然很累，但是很开心 = tuy rất mệt nhưng rất vui.',
    ),
    listen(
      '男：你学汉语学了多长时间了？\n女：已经学了两年了，现在能看懂一些中文新闻。',
      'Trình độ tiếng Trung của cô gái thế nào?',
      ['Có thể đọc hiểu một số tin tức tiếng Trung', 'Hoàn toàn không hiểu gì', 'Chỉ biết nói xin chào', 'Mới bắt đầu học'],
      0,
      '能看懂一些中文新闻 = có thể đọc hiểu một số bản tin tiếng Trung.',
    ),
    listen(
      '女：明天下午的会议几点开始？\n男：原来定在两点，现在改到两点半了。',
      'Cuộc họp bắt đầu lúc mấy giờ?',
      ['2 giờ 30', '2 giờ', '3 giờ', '2 giờ 15'],
      0,
      '改到两点半了 = đổi sang 2 giờ rưỡi.',
    ),
    listen(
      '男：这家饭馆的菜怎么样？\n女：味道不错，就是人太多，要等很久。',
      'Cô gái đánh giá nhà hàng thế nào?',
      ['Món ăn ngon nhưng quá đông khách', 'Món ăn dở nhưng ít khách', 'Vừa rẻ vừa yên tĩnh', 'Quá đắt'],
      0,
      '味道不错，就是人太多 = món ăn khá ngon, chỉ có điều quá đông người.',
    ),
    listen(
      '女：你怎么还没出发？\n男：我的车坏了，正在修，可能要迟到二十分钟。',
      'Vì sao người nam chưa xuất phát?',
      ['Xe bị hỏng đang sửa', 'Ngủ quên', 'Đang đợi bạn', 'Không muốn đi'],
      0,
      '车坏了，正在修 = xe hỏng rồi, đang sửa.',
    ),
    listen(
      '男：这次考试你考得怎么样？\n女：比上次进步了十分，不过听力还要多练习。',
      'Cô gái cần luyện thêm kỹ năng nào?',
      ['Nghe hiểu', 'Nói', 'Đọc hiểu', 'Viết'],
      0,
      '听力还要多练习 = kỹ năng nghe vẫn cần luyện tập thêm.',
    ),
  ],
  reading: [
    readSet(
      'Lời mời sinh nhật',
      '小王：\n你好！下周六是我的生日，我想请几个朋友来我家吃晚饭。我妈妈会做很多好吃的菜。晚饭后我们还可以一起看电影、玩游戏。你家离我家不远，坐地铁二十分钟就到。你六点以前能来吗？\n期待你的回复！\n小李',
      [
        {
          prompt: 'Thứ Bảy tới Tiểu Vương sẽ làm gì?',
          options: ['Mời bạn đến nhà ăn tối', 'Mời bạn đi ăn ở nhà hàng', 'Cùng bạn đi xem phim', 'Cùng gia đình đi du lịch'],
          answer: 0,
          explanation: '我想请几个朋友来我家吃晚饭 = tôi muốn mời vài người bạn đến nhà ăn tối.',
        },
        {
          prompt: 'Nhà Tiểu Vương có xa không?',
          options: ['Đi tàu điện ngầm 20 phút là đến', 'Rất gần, đi bộ 5 phút', 'Rất xa, phải đi máy bay', 'Đi tàu hỏa một tiếng'],
          answer: 0,
          explanation: '坐地铁二十分钟就到 = đi tàu điện ngầm hai mươi phút là tới.',
        },
        {
          prompt: 'Tiểu Lý mong Tiểu Vương đến trước mấy giờ?',
          options: ['6 giờ', '5 giờ', '7 giờ', '6 giờ 30'],
          answer: 0,
          explanation: '你六点以前能来吗？= bạn có thể đến trước 6 giờ không?',
        },
      ],
    ),
    readSet(
      'Mua sắm trực tuyến',
      '现在越来越多的年轻人喜欢在网上买东西。网上购物不但方便，而且选择多、价格也比较便宜。不过，网上买东西也有缺点：看不到真的东西，有时候送来的商品和图片不一样。因此，我们在网上购物时，要仔细看别人的评价，还要注意保护个人信息。',
      [
        {
          prompt: 'Ưu điểm của mua sắm trực tuyến là gì?',
          options: ['Tiện lợi, nhiều lựa chọn, giá khá rẻ', 'Chắc chắn mua được hàng tốt nhất', 'Có thể nhận hàng ngay lập tức', 'Không cần trả tiền'],
          answer: 0,
          explanation: '网上购物不但方便，而且选择多、价格也比较便宜.',
        },
        {
          prompt: 'Nhược điểm của mua sắm trực tuyến là gì?',
          options: ['Có lúc hàng nhận được khác với hình ảnh', 'Quá ít lựa chọn', 'Giá quá đắt', 'Không xem được đánh giá'],
          answer: 0,
          explanation: '看不到真的东西，有时候送来的商品和图片不一样.',
        },
        {
          prompt: 'Tác giả khuyên gì khi mua hàng trực tuyến?',
          options: ['Xem đánh giá và bảo vệ thông tin cá nhân', 'Chỉ quan tâm đến giá', 'Mua thật nhiều', 'Không dùng điện thoại'],
          answer: 0,
          explanation: '要仔细看别人的评价，还要注意保护个人信息.',
        },
      ],
    ),
  ],
  writing: [
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['虽然', '今天', '下雨', '，', '但是', '我', '还是', '去', '了', '图书馆', '。'],
      '虽然今天下雨，但是我还是去了图书馆。Tuy hôm nay trời mưa, nhưng tôi vẫn đến thư viện.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['他', '把', '作业', '写', '完', '以后', '才', '去', '睡觉', '。'],
      '他把作业写完以后才去睡觉。Cậu ấy viết xong bài tập rồi mới đi ngủ.',
    ),
    translation({
      prompt: 'Dịch sang tiếng Trung: “Tuy hôm nay trời mưa, nhưng tôi vẫn đến lớp học tiếng Trung.”',
      keywords: [
        { label: 'tuy… nhưng…', any: ['虽然', '虽说', '尽管'] },
        { label: 'mưa', any: ['下雨', '雨天'] },
        { label: 'nhưng', any: ['但是', '但', '可是'] },
        { label: 'vẫn', any: ['还是', '仍然', '仍'] },
        { label: 'lớp học tiếng Trung', any: ['汉语课', '中文课', '华语课', '上课', '学汉语', '学习汉语'] },
      ],
      patterns: [
        { label: 'Cấu trúc 虽然…但是…', parts: [['虽然', '虽说', '尽管'], ['但是', '但', '可是']] },
        { label: 'Cấu trúc 还是 + động từ', parts: [['还是', '仍然', '仍']] },
      ],
      minChars: 10,
      idealChars: 18,
      sampleAnswer: '虽然今天下雨，但是我还是去上汉语课了。',
      explanation: 'Cặp 虽然…但是… diễn tả nhượng bộ; 还是 nhấn mạnh “vẫn” trước hành động. Có thể dùng 了 cuối câu để nhấn mạnh sự việc đã xảy ra.',
    }),
    essay({
      prompt: 'Viết đoạn văn ngắn (khoảng 60–85 chữ Hán) kể về một lần bạn gặp khó khăn trong học tập và cách bạn vượt qua.',
      keywords: [
        { label: 'khó khăn', any: ['困难', '难', '问题', '不会', '不好', '不及格', '跟不上'] },
        { label: 'môn học', any: ['汉语', '中文', '数学', '英语', '听力', '口语', '阅读', '写作', '考试', '功课'] },
        { label: 'cách vượt qua', any: ['努力', '坚持', '练习', '请教', '问', '复习', '查', '想办法', '总结', '笔记'] },
        { label: 'kết quả', any: ['进步', '提高', '成功', '通过', '考好', '学会', '明白', '解决', '克服', '收获'] },
      ],
      patterns: [
        { label: 'Cấu trúc 虽然…但是…', parts: [['虽然', '虽说', '尽管'], ['但是', '但', '可是']] },
        { label: 'Cấu trúc 越来越…', parts: [['越来越']] },
      ],
      connectors: ['后来', '然后', '于是', '最后', '因为', '所以', '但是', '虽然', '而且', '还', '先', '接着', '通过', '因此', '慢慢', '终于'],
      minChars: 55,
      idealChars: 85,
      minSentences: 4,
      sampleAnswer: '上学期，我的汉语听力不太好，心里很着急。虽然我每天都听录音，但是进步很慢。后来，老师建议我多和同学练习。我坚持每天听半小时中文节目，遇到不懂的地方就请教老师。慢慢地，我的听力越来越好，期末考试成绩也提高了很多。我明白了：只要坚持努力，就一定能克服困难。',
      explanation: 'Bài mẫu có đủ 4 phần: nêu khó khăn → quá trình cố gắng (có 虽然…但是…, 越来越) → kết quả → bài học rút ra. Hãy dùng từ nối để các câu liên kết chặt chẽ.',
    }),
  ],
};
