import type { RawLevelContent } from './types';
import { essay, fill, listen, order, readSet, s, translation } from './types';

export const hsk5Content: RawLevelContent = {
  vocab: [
    s(
      'Chọn từ thích hợp: 面对激烈的市场竞争，企业必须不断 ____，才能保持优势。',
      ['创作', '创新', '创立', '创办'],
      1,
      '创新 (chuàngxīn) = đổi mới, sáng tạo. 创作 = sáng tác; 创立/创办 = thành lập.',
    ),
    s(
      'Chọn từ thích hợp: 良好的信誉是公司最宝贵的 ____ 资产。',
      ['无形', '无尽', '无效', '无关'],
      0,
      '无形资产 = tài sản vô hình (thương hiệu, uy tín…). 无尽 = vô tận; 无效 = vô hiệu; 无关 = không liên quan.',
    ),
    s(
      'Chọn từ thích hợp: 通过这次活动，大家 ____ 到了团队合作的重要性。',
      ['考虑', '发现', '意识', '观察'],
      2,
      '意识到 = nhận thức được. 考虑 = cân nhắc; 发现 = phát hiện; 观察 = quan sát.',
    ),
    s(
      'Chọn từ thích hợp: 这家老店之所以能 ____ 至今，靠的是诚信和品质。',
      ['经历', '经营', '经过', '经验'],
      1,
      '经营 (jīngyíng) = kinh doanh. 经历 = trải qua; 经过 = trải qua/quá trình; 经验 = kinh nghiệm.',
    ),
    s(
      'Chọn từ thích hợp: 他提出的方案很有 ____，既省钱又实用。',
      ['创造', '创意', '创作', '创建'],
      1,
      '有创意 = giàu ý tưởng sáng tạo. 创造 (sáng tạo ra), 创作 (sáng tác), 创建 (thành lập) đều là động từ.',
    ),
    s(
      'Chọn từ thích hợp: 遇到突发情况时，最重要的是保持 ____，不要慌张。',
      ['冷淡', '冷清', '冷静', '寒冷'],
      2,
      '保持冷静 = giữ bình tĩnh. 冷淡 = lạnh nhạt; 冷清 = vắng vẻ; 寒冷 = lạnh lẽo.',
    ),
    s(
      'Chọn từ thích hợp: 旅行能让人开阔 ____，增长见识。',
      ['眼神', '眼光', '眼界', '眼睛'],
      2,
      '开阔眼界 = mở rộng tầm mắt. 眼光 = ánh nhìn/tầm nhìn; 眼神 = ánh mắt; 眼睛 = mắt.',
    ),
    s(
      'Chọn từ thích hợp: 虽然计划很完美，但在 ____ 过程中还是遇到了不少困难。',
      ['实现', '表现', '实验', '实施'],
      3,
      '实施过程 = quá trình thực hiện (kế hoạch, chính sách). 实现 = thực hiện được (mục tiêu); 表现 = biểu hiện; 实验 = thí nghiệm.',
    ),
  ],
  grammar: [
    s(
      'Chọn từ đúng: ____ 明天天气不好，我们也要按计划出发。',
      ['虽然', '因为', '即使', '只要'],
      2,
      '即使…也… = cho dù… cũng…, diễn tả nhượng bộ giả định.',
    ),
    s(
      'Chọn từ đúng: 与其在家抱怨，____ 行动起来想办法解决问题。',
      ['不如', '宁可', '不但', '何况'],
      0,
      '与其 A 不如 B = thà A còn hơn B / không bằng B. 与其…不如… đưa ra lựa chọn tốt hơn.',
    ),
    s(
      'Chọn từ đúng: 除非你亲自去道歉，____ 他不会再原谅你。',
      ['而且', '否则', '于是', '甚至'],
      1,
      '除非…否则… = trừ khi… nếu không thì…',
    ),
    s(
      'Chọn từ đúng: ____ 困难再多，我们都必须按时完成任务。',
      ['尽管', '即使', '因为', '无论'],
      3,
      '无论 + danh từ/đại từ nghi vấn + 都/也: 无论困难再多，我们都… = dù khó khăn nhiều thế nào, chúng ta đều…',
    ),
    fill(
      'Điền một chữ Hán: ____ 使他失败了，他也不会放弃。',
      ['即'],
      '即使…也… = cho dù… cũng…: 即使使他失败了，他也不会放弃.',
    ),
    fill(
      'Điền một chữ Hán: ____ 非我们共同努力，否则很难按时完成任务。',
      ['除'],
      '除非…否则… = trừ khi… nếu không thì…',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['不管', '工作', '多', '忙', '，', '他', '每天', '都', '会', '抽出', '时间', '陪', '家人', '。'],
      '不管工作多忙，他每天都会抽出时间陪家人。Dù công việc bận thế nào, ngày nào anh ấy cũng trích thời gian ở bên gia đình.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['与其', '羡慕', '别人', '的', '成功', '，', '不如', '脚踏实地', '去', '努力', '。'],
      '与其羡慕别人的成功，不如脚踏实地去努力。Thay vì ghen tị với thành công của người khác, chi bằng chân thật nỗ lực.',
    ),
  ],
  listening: [
    listen(
      '女：王经理，您认为年轻人创业最需要具备什么条件？\n男：我觉得资金并不是最重要的，关键是要有好的想法和坚持下去的勇气。很多人失败，不是因为项目不好，而是遇到一点困难就放弃了。',
      'Người đàn ông cho rằng khởi nghiệp quan trọng nhất là gì?',
      ['Đủ vốn', 'Ý tưởng tốt và dũng khí kiên trì', 'Nhiều mối quan hệ', 'Gia đình hậu thuẫn'],
      1,
      '关键是要有好的想法和坚持下去的勇气 = điều then chốt là có ý tưởng tốt và lòng dũng cảm kiên trì đến cùng.',
    ),
    listen(
      '男：这次的环保公益活动，你们公司为什么愿意投入这么多？\n女：企业不能只想着赚钱。我们希望通过实际行动回馈社会，也让员工在参与中增强社会责任感。',
      'Vì sao công ty của cô ấy ủng hộ hoạt động bảo vệ môi trường?',
      ['Để tăng giá sản phẩm', 'Để giảm lương nhân viên', 'Để nhận thưởng từ chính phủ', 'Để cống hiến cho xã hội và nâng cao trách nhiệm của nhân viên'],
      3,
      '回馈社会，也让员工在参与中增强社会责任感 = đóng góp cho xã hội, đồng thời giúp nhân viên nâng cao tinh thần trách nhiệm xã hội.',
    ),
    listen(
      '女：最近这部讲传统文化的纪录片很火，你看了吗？\n男：看了，它没有用太多华丽的画面，而是通过普通人的故事展现传统手艺的魅力，让人看了很受触动。',
      'Người nam thấy bộ phim tài liệu thế nào?',
      ['Hình ảnh rất hoa lệ', 'Nội dung rất nhàm chán', 'Dùng câu chuyện của người bình thường để thể hiện sức hút của nghề thủ công truyền thống', 'Chỉ phù hợp với người lớn tuổi'],
      2,
      '通过普通人的故事展现传统手艺的魅力 = thông qua câu chuyện của những người bình thường để thể hiện sức hút của nghề thủ công truyền thống.',
    ),
    listen(
      '男：你在这家公司工作了五年，为什么突然想辞职去读书？\n女：工作越久，我越发现自己知识上的不足。与其一直停留在原来的位置，不如趁现在还有精力，去学一些新的东西。',
      'Vì sao cô gái muốn nghỉ việc để đi học?',
      ['Lương quá thấp', 'Quan hệ với đồng nghiệp không tốt', 'Muốn chuyển sang thành phố khác', 'Muốn bù đắp thiếu hụt kiến thức và học điều mới'],
      3,
      '发现自己知识上的不足…去学一些新的东西 = nhận ra sự thiếu hụt kiến thức… đi học thêm những điều mới.',
    ),
    listen(
      '女：您好，我想了解一下，这个智能手表适合老人使用吗？\n男：非常适合。它除了能监测心率和睡眠，还有紧急呼叫功能。一旦老人摔倒或者感觉不舒服，按下按钮就能马上联系家人。',
      'Người nam giới thiệu đặc điểm gì của đồng hồ thông minh?',
      ['Chỉ dùng để xem giờ', 'Theo dõi sức khỏe và gọi khẩn cấp khi cần', 'Giá thành rất rẻ', 'Có thể thay bác sĩ khám bệnh'],
      1,
      '监测心率和睡眠，还有紧急呼叫功能 = theo dõi nhịp tim và giấc ngủ, còn có chức năng gọi khẩn cấp.',
    ),
    listen(
      '男：这次作文比赛你没有获奖，会不会很失望？\n女：说实话，一开始有点儿失落，但看到获奖同学的作文后，我发现了自己的差距。这次经历反而让我更清楚以后该往哪个方向努力。',
      'Thái độ của cô gái đối với kết quả cuộc thi là gì?',
      ['Hoàn toàn không quan tâm', 'Định từ bỏ việc viết lách', 'Thấy ban giám khảo không công bằng', 'Nhận ra khoảng cách và rõ hơn hướng cố gắng'],
      3,
      '发现了自己的差距…更清楚以后该往哪个方向努力 = nhận ra khoảng cách của bản thân… rõ hơn nên nỗ lực theo hướng nào.',
    ),
  ],
  reading: [
    readSet(
      'Làm chủ thông tin',
      '在信息爆炸的时代，我们每天都被大量的信息包围。打开手机，各种新闻、短视频和广告争先恐后地争夺我们的注意力。表面上看，我们似乎知道得越来越多；实际上，真正能够静下心来深入思考的时间却越来越少。\n有研究发现，频繁地在不同信息之间切换，会让人难以集中注意力。当我们习惯于快速浏览、随手点赞时，大脑会逐渐失去耐心，不愿意阅读长篇文字，也不愿意花时间去理解与自己不同的观点。长此以往，我们很容易被困在自己熟悉的信息圈子里，误以为看到的就是全部事实。\n因此，面对海量信息，我们更需要保持清醒的头脑。一方面，要学会筛选可靠的信息来源，不轻信、不盲从；另一方面，也要主动给自己留出“离线”的时间，读书、思考，或者与身边的人认真交流。只有这样，我们才能真正成为信息的主人。',
      [
        {
          prompt: 'Theo bài đọc, bùng nổ thông tin mang đến vấn đề gì?',
          options: ['Khó tĩnh tâm suy nghĩ sâu sắc', 'Càng ngày càng khó tiếp cận thông tin', 'Không còn điện thoại để dùng', 'Không cần đọc sách nữa'],
          answer: 0,
          explanation: '真正能够静下心来深入思考的时间却越来越少.',
        },
        {
          prompt: '“信息圈子” trong bài ám chỉ điều gì?',
          options: ['Phạm vi thông tin quen thuộc, chỉ tiếp xúc với quan điểm tương tự', 'Phòng tài liệu của thư viện', 'Dung lượng lưu trữ của điện thoại', 'Nhóm trò chuyện giữa bạn bè'],
          answer: 0,
          explanation: '被困在自己熟悉的信息圈子里，误以为看到的就是全部事实.',
        },
        {
          prompt: 'Tác giả cho rằng trước lượng thông tin khổng lồ nên làm gì?',
          options: ['Sàng lọc nguồn tin cậy và dành thời gian “ngắt kết nối” để suy nghĩ', 'Cố gắng xem nhiều video ngắn hơn', 'Chỉ tin vào phán đoán của bản thân', 'Hoàn toàn không dùng điện thoại'],
          answer: 0,
          explanation: '一方面，要学会筛选可靠的信息来源…另一方面，也要主动给自己留出“离线”的时间.',
        },
      ],
    ),
    readSet(
      'Sức sống của nghề thủ công',
      '近年来，随着生活节奏不断加快，越来越多的人开始怀念那些慢下来的时光。手工制作的陶瓷、木器、刺绣等传统手工艺品，重新走进了人们的视野。它们之所以受到欢迎，不仅因为做工精细、富有温度，更因为它们承载着一代代手艺人的智慧和情感。\n然而，传统手工艺的传承并不容易。一方面，学习一门手艺往往需要几年甚至更长时间，年轻人很难静下心来坚持；另一方面，机器生产的产品价格更低、产量更大，给手工产品带来了巨大的竞争压力。面对这样的现实，一些手艺人并没有一味抱怨，而是尝试把传统技艺与现代设计结合起来，通过电商平台和短视频让更多人了解自己的作品。\n传统不是一成不变的过去，而是可以不断生长的力量。只有在保留手艺精髓的基础上大胆创新，传统手工艺才能在今天找到新的生命力。',
      [
        {
          prompt: 'Điều nào KHÔNG phải lý do khiến đồ thủ công truyền thống được ưa chuộng?',
          options: ['Sản phẩm máy móc có giá thấp hơn', 'Làm tỉ mỉ, ấm áp tình cảm', 'Mang trí tuệ và tình cảm của bao thế hệ nghệ nhân', 'Khiến người ta nhớ về nhịp sống chậm lại'],
          answer: 0,
          explanation: 'Giá thấp hơn là lợi thế của sản phẩm máy móc, tạo áp lực cạnh tranh — không phải lý do đồ thủ công được yêu thích.',
        },
        {
          prompt: 'Việc truyền thừa nghề thủ công truyền thống gặp khó khăn gì?',
          options: ['Thời gian học dài, áp lực cạnh tranh từ sản phẩm máy móc', 'Quá nhiều người trẻ', 'Nguyên liệu đã biến mất hoàn toàn', 'Không còn ai thích đồ thủ công'],
          answer: 0,
          explanation: '学习一门手艺往往需要几年甚至更长时间…机器生产的产品价格更低、产量更大，给手工产品带来了巨大的竞争压力.',
        },
        {
          prompt: 'Một số nghệ nhân đã tìm lối thoát bằng cách nào?',
          options: ['Kết hợp kỹ thuật truyền thống với thiết kế hiện đại, thương mại điện tử và video ngắn', 'Giảm chất lượng để hạ giá', 'Từ bỏ thủ công, chuyển hẳn sang máy móc', 'Chỉ chờ chính phủ hỗ trợ'],
          answer: 0,
          explanation: '把传统技艺与现代设计结合起来，通过电商平台和短视频让更多人了解自己的作品.',
        },
      ],
    ),
  ],
  writing: [
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['不得不', '承认', '，', '在', '某些', '方面', '我们', '确实', '还', '有', '很大', '的', '差距', '。'],
      '不得不承认，在某些方面我们确实还有很大的差距。Không thể không thừa nhận, ở một số phương diện chúng ta thực sự vẫn còn khoảng cách lớn.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['真正', '成熟', '的', '人', '不会', '因为', '一时', '失败', '就', '否定', '自己', '。'],
      '真正成熟的人不会因为一时失败就否定自己。Người thực sự trưởng thành sẽ không vì thất bại nhất thời mà phủ định bản thân.',
    ),
    translation({
      prompt: 'Dịch sang tiếng Trung: “Chính vì anh ấy luôn đặt lợi ích của tập thể lên hàng đầu nên đã giành được sự tin tưởng và tôn trọng của mọi người.”',
      keywords: [
        { label: 'bởi vì', any: ['因为', '正因为', '正是', '之所以'] },
        { label: 'luôn', any: ['始终', '一直', '总是'] },
        { label: 'tập thể', any: ['集体'] },
        { label: 'lợi ích', any: ['利益'] },
        { label: 'đặt lên hàng đầu', any: ['放在第一位', '放在首位', '摆在第一位', '摆在首位', '放第一位', '放首位'] },
        { label: 'giành được', any: ['赢得', '得到', '获得', '博得'] },
        { label: 'tin tưởng', any: ['信任'] },
        { label: 'tôn trọng', any: ['尊重'] },
        { label: 'mọi người', any: ['大家', '人们', '众人'] },
      ],
      patterns: [
        { label: 'Cấu trúc nguyên nhân – kết quả', parts: [['因为', '正因为', '正是', '之所以'], ['所以', '因此', '才', '因而']] },
        { label: 'Cấu trúc 把…放在…', parts: [['把', '将'], ['放在', '摆在']] },
      ],
      minChars: 20,
      idealChars: 33,
      sampleAnswer: '正是因为他始终把集体利益放在第一位，所以赢得了大家的信任和尊重。',
      explanation: 'Câu gốc nhấn mạnh nguyên nhân bằng 正是因为…所以…; 始终 = luôn luôn; 把集体利益放在第一位 = đặt lợi ích tập thể lên hàng đầu.',
    }),
    essay({
      prompt: 'Viết đoạn văn khoảng 100–120 chữ Hán bàn về câu nói: “Thất bại là mẹ thành công.” Nêu quan điểm, ít nhất hai lý do và một ví dụ.',
      hint: 'Gợi ý: dùng 之所以…是因为…, 只有…才… và 虽然…但是… để tăng tính lập luận.',
      keywords: [
        { label: 'thất bại', any: ['失败', '挫折'] },
        { label: 'thành công', any: ['成功'] },
        { label: 'quan điểm', any: ['我认为', '我觉得', '在我看来', '同意', '赞同', '确实', '的确', '不可怕', '财富', '必经之路'] },
        { label: 'lý do / ví dụ', any: ['因为', '首先', '一方面', '例如', '比如', '拿', '有一次', '爱迪生', '发明'] },
        { label: 'bài học / giải pháp', any: ['经验', '教训', '成长', '坚持', '努力', '放弃', '勇气', '尝试', '总结', '基石', '机会', '积累'] },
      ],
      patterns: [
        { label: 'Cấu trúc 之所以…是因为…', parts: [['之所以', '因为', '由于', '正是'], ['所以', '才', '因此', '因而', '从而']] },
        { label: 'Cấu trúc 只有…才…', parts: [['只有', '只要'], ['才', '就']] },
        { label: 'Cấu trúc 虽然…但是…', parts: [['虽然', '尽管'], ['但是', '但', '然而', '可是']] },
      ],
      connectors: ['首先', '其次', '再次', '此外', '例如', '比如', '因此', '所以', '总之', '最后', '一方面', '另一方面', '当然', '后来', '最终', '从而'],
      minChars: 90,
      idealChars: 120,
      minSentences: 5,
      sampleAnswer: '在我看来，失败并不可怕，它往往是通往成功的必经之路。之所以这样说，是因为失败能让我们看清自己的不足，从而积累宝贵的经验。其次，每一次重新开始都需要勇气，而这种勇气会让我们变得更加坚强。爱迪生发明电灯时经历了无数次失败，但他没有放弃，最终才取得了成功。当然，失败并不会自动变成成功。虽然失败会带来暂时的痛苦，但是它也能教会我们如何面对挫折。只有认真总结经验、坚持努力，才能真正把失败转化为成功的基石。因此，我们应该感谢失败，把它当作成长的机会。',
      explanation: 'Bài mẫu kết hợp lập luận (lý do, ví dụ) với các cấu trúc 之所以…是因为…, 虽然…但是…, 只有…才… và kết luận bằng 因此. Hãy chú ý liên kết câu bằng từ nối.',
    }),
  ],
};
