import type { RawLevelContent } from './types';
import { essay, fill, listen, order, readSet, s, translation } from './types';

export const hsk4Content: RawLevelContent = {
  vocab: [
    s(
      'Chọn từ thích hợp: 这次面试很重要，你要认真 ____，别迟到。',
      ['参观', '准备', '邀请', '原谅'],
      1,
      '准备 (zhǔnbèi) = chuẩn bị. 认真准备 phỏng vấn = chuẩn bị phỏng vấn nghiêm túc.',
    ),
    s(
      'Chọn từ thích hợp: 随着科技的发展，人工智能正在 ____ 改变我们的生活。',
      ['突然', '到底', '逐渐', '究竟'],
      2,
      '逐渐 (zhújiàn) = dần dần. 突然 = đột ngột; 到底/究竟 = rốt cuộc (dùng trong câu hỏi).',
    ),
    s(
      'Chọn từ thích hợp: 不管工作多忙，他每周都会 ____ 时间锻炼身体。',
      ['指出', '抽出', '取出', '支出'],
      1,
      '抽出时间 = tranh thủ/trích ra thời gian. 指出 = chỉ ra; 取出 = lấy ra; 支出 = chi tiêu.',
    ),
    s(
      'Chọn từ thích hợp: 面对压力，他总能调整好自己的 ____，重新出发。',
      ['心态', '心跳', '心事', '心意'],
      0,
      '调整心态 = điều chỉnh tâm thế. 心跳 = nhịp tim; 心事 = tâm sự; 心意 = tấm lòng.',
    ),
    s(
      'Chọn từ thích hợp: 这家公司的产品质量很好，价格也比较 ____，所以很受欢迎。',
      ['合理', '合作', '合法', '合格'],
      0,
      '价格合理 = giá cả hợp lý. 合作 = hợp tác; 合法 = hợp pháp; 合格 = đạt tiêu chuẩn.',
    ),
    s(
      'Chọn từ thích hợp: 每个人都应该 ____ 交通规则，注意安全。',
      ['保持', '坚持', '遵守', '保护'],
      2,
      '遵守规则 = tuân thủ quy tắc. 保持 = duy trì; 坚持 = kiên trì; 保护 = bảo vệ.',
    ),
    s(
      'Chọn từ thích hợp: 他并不是不会做，____ 不愿意做。',
      ['而且', '但是', '所以', '而是'],
      3,
      'Cấu trúc 不是…而是… = không phải… mà là…: 并不是不会做，而是不愿意做.',
    ),
    s(
      'Chọn từ thích hợp: 这次活动办得很成功，____ 了大家的一致好评。',
      ['输掉', '放弃', '赢得', '拒绝'],
      2,
      '赢得好评 = giành được lời khen ngợi. 输掉 = thua mất; 放弃 = từ bỏ; 拒绝 = từ chối.',
    ),
  ],
  grammar: [
    s(
      'Chọn từ đúng: 这件事你 ____ 告诉他，他一定会生气的。',
      ['万一', '千万', '到底', '究竟'],
      1,
      '千万 + 别/不要 = nhất định đừng…, dùng để khuyên ngăn mạnh: 千万别告诉他.',
    ),
    s(
      'Chọn từ đúng: ____ 困难多大，我们都要坚持到底。',
      ['虽然', '因为', '无论', '只要'],
      2,
      '无论 + đại từ nghi vấn/hoặc… + 都/也: 无论困难多大，我们都要… = dù khó khăn đến đâu…',
    ),
    s(
      'Chọn từ đúng: 他连自己的名字 ____ 写不好，怎么当老师？',
      ['都', '才', '就', '却'],
      0,
      'Cấu trúc 连…都/也… = đến cả… cũng…: 连自己的名字都写不好.',
    ),
    s(
      'Chọn từ đúng: 只有努力学习，____ 能取得好成绩。',
      ['就', '才', '都', '也'],
      1,
      '只有…才… = chỉ có… mới…; phân biệt với 只要…就… = chỉ cần… là…',
    ),
    fill(
      'Điền một chữ Hán: ____ 然你已经决定了，我就支持你。',
      ['既'],
      '既然…就… = đã… thì…, dùng khi đưa ra kết luận dựa trên sự thật đã biết.',
    ),
    fill(
      'Điền một chữ Hán: 随着人民生活水平的不 ____ 提高，旅游的人越来越多。',
      ['断'],
      '不断 (bùduàn) = không ngừng. 不断提高 = không ngừng nâng cao.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['无论', '遇到', '什么', '困难', '，', '我们', '都', '不能', '放弃', '。'],
      '无论遇到什么困难，我们都不能放弃。Dù gặp khó khăn gì, chúng ta đều không được bỏ cuộc.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['他', '宁愿', '自己', '多', '辛苦', '一点儿', '，', '也', '不愿', '让', '家人', '担心', '。'],
      '他宁愿自己多辛苦一点儿，也不愿让家人担心。Anh ấy thà mình vất vả thêm một chút còn hơn để gia đình lo lắng.',
    ),
  ],
  listening: [
    listen(
      '女：这次招聘会你打算应聘哪家公司？\n男：我想去那家做环保产品的公司，虽然工资不是最高的，但是发展空间很大。',
      'Vì sao người nam chọn công ty đó?',
      ['Cơ hội phát triển lớn', 'Lương cao nhất', 'Gần nhà', 'Công việc nhàn hạ'],
      0,
      '发展空间很大 = không gian phát triển rất lớn.',
    ),
    listen(
      '男：你最近怎么总是没精神？\n女：别提了，这几天为了准备考试，每天都复习到半夜。',
      'Vì sao gần đây cô gái không có tinh thần?',
      ['Ôn thi đến khuya', 'Bị ốm', 'Áp lực công việc', 'Mất ngủ'],
      0,
      '为了准备考试，每天都复习到半夜 = vì chuẩn bị thi nên ngày nào cũng ôn đến nửa đêm.',
    ),
    listen(
      '女：你看上去不太高兴，发生什么事了？\n男：我本来约了朋友去看电影，结果他临时有事，去不了了。',
      'Vì sao người nam không vui?',
      ['Bạn bận đột xuất nên không đi xem phim được', 'Phim không hay', 'Vé quá đắt', 'Anh ấy không muốn đi'],
      0,
      '朋友临时有事，去不了了 = bạn đột xuất có việc nên không đi được.',
    ),
    listen(
      '男：听说你打算换工作？\n女：是啊，现在的工作虽然稳定，但是太单调了，我想趁年轻多尝试一些新的挑战。',
      'Vì sao cô gái muốn đổi việc?',
      ['Muốn thử thách mới', 'Lương quá thấp', 'Đồng nghiệp không tốt', 'Nhà quá xa'],
      0,
      '趁年轻多尝试一些新的挑战 = tranh thủ lúc còn trẻ thử thêm những thách thức mới.',
    ),
    listen(
      '女：这家新开的餐厅怎么样？\n男：环境不错，菜也很有特色，就是上菜太慢，我们等了一个小时。',
      'Người nam đánh giá nhà hàng thế nào?',
      ['Môi trường và món ăn ổn nhưng lên món chậm', 'Mọi thứ đều rất hài lòng', 'Món ăn không ngon', 'Giá quá đắt'],
      0,
      '环境不错，菜也很有特色，就是上菜太慢 = không gian ổn, món ăn đặc sắc, chỉ có điều lên món quá chậm.',
    ),
    listen(
      '男：这次汉语演讲比赛你准备得怎么样了？\n女：稿子已经写好了，不过我还得多练习几遍，免得上台的时候紧张。',
      'Tiếp theo cô gái cần làm gì?',
      ['Luyện tập bài nói nhiều lần', 'Viết lại bài phát biểu', 'Từ bỏ cuộc thi', 'Tìm thầy đăng ký'],
      0,
      '我还得多练习几遍 = tôi còn phải luyện tập thêm vài lần.',
    ),
  ],
  reading: [
    readSet(
      'Điện thoại thông minh',
      '如今，智能手机已经成为人们生活中不可缺少的一部分。它不仅可以用来打电话、发信息，还能帮助我们学习、购物、导航和支付。然而，过度使用手机也带来了不少问题。许多人习惯了低头看手机，甚至在走路、吃饭时也离不开它。长时间看屏幕不仅会伤害眼睛，还会影响睡眠质量，减少与家人朋友面对面交流的时间。\n专家建议，我们应该学会合理使用手机。比如，睡前一小时尽量不要看手机；吃饭时把手机放在一边，专心陪伴家人；周末多到户外运动，感受真实的世界。只有这样，我们才能做手机的主人，而不是它的奴隶。',
      [
        {
          prompt: 'Theo bài đọc, điện thoại thông minh mang lại lợi ích gì?',
          options: ['Học tập, mua sắm, dẫn đường và thanh toán tiện lợi', 'Khiến con người không cần vận động', 'Thay thế hoàn toàn gia đình, bạn bè', 'Giúp ngủ ngon hơn'],
          answer: 0,
          explanation: '还能帮助我们学习、购物、导航和支付.',
        },
        {
          prompt: 'Lạm dụng điện thoại có thể gây ra vấn đề gì?',
          options: ['Hại mắt, ảnh hưởng giấc ngủ và giao tiếp trực tiếp', 'Nâng cao hiệu quả học tập', 'Tăng cường sức khỏe', 'Khiến người ta thích vận động hơn'],
          answer: 0,
          explanation: '伤害眼睛，还会影响睡眠质量，减少与家人朋友面对面交流的时间.',
        },
        {
          prompt: 'Chuyên gia khuyên một giờ trước khi đi ngủ nên làm gì?',
          options: ['Cố gắng không xem điện thoại', 'Dùng điện thoại lâu hơn', 'Dùng điện thoại nghe nhạc', 'Nhắn tin cho bạn bè'],
          answer: 0,
          explanation: '睡前一小时尽量不要看手机.',
        },
      ],
    ),
    readSet(
      'Làm việc linh hoạt',
      '随着互联网的发展，越来越多的人开始选择灵活的工作方式，比如在家办公、自由职业等。灵活办公的好处很明显：员工可以自己安排时间，不必每天花几个小时在路上，还能更好地照顾家庭。对企业来说，这样也能节省办公成本，吸引更多优秀人才。\n不过，灵活办公并不意味着轻松。离开了办公室，工作和生活的界限容易变得模糊。有的人在家工作时经常被家人或家务打扰，有的人则因为担心失去机会而长时间工作，反而比以前更累。因此，专家提醒，选择灵活办公的人必须学会管理时间，保持规律的生活，并主动与同事沟通。',
      [
        {
          prompt: 'Theo bài đọc, làm việc linh hoạt có lợi gì cho doanh nghiệp?',
          options: ['Tiết kiệm chi phí và thu hút nhân tài', 'Giảm lương nhân viên', 'Không cần đào tạo nhân viên', 'Khiến nhân viên tăng ca mỗi ngày'],
          answer: 0,
          explanation: '节省办公成本，吸引更多优秀人才.',
        },
        {
          prompt: 'Làm việc linh hoạt có thể mang đến vấn đề gì?',
          options: ['Ranh giới giữa công việc và cuộc sống dễ bị mờ nhạt', 'Tiền thuê nhà ngày càng đắt', 'Giao thông càng tắc nghẽn', 'Đồng nghiệp không thể liên lạc'],
          answer: 0,
          explanation: '工作和生活的界限容易变得模糊.',
        },
        {
          prompt: 'Lời khuyên của chuyên gia dành cho người làm việc linh hoạt là gì?',
          options: ['Quản lý thời gian, sống có quy luật và chủ động giao tiếp', 'Mỗi ngày đến văn phòng', 'Giảm thời gian nghỉ ngơi', 'Chỉ làm việc với người nhà'],
          answer: 0,
          explanation: '必须学会管理时间，保持规律的生活，并主动与同事沟通.',
        },
      ],
    ),
  ],
  writing: [
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['既然', '你', '已经', '答应', '了', '别人', '，', '就', '应该', '认真', '完成', '。'],
      '既然你已经答应了别人，就应该认真完成。Đã đồng ý với người ta rồi thì bạn nên hoàn thành nghiêm túc.',
    ),
    order(
      'Sắp xếp các từ thành câu hoàn chỉnh:',
      ['随着', '城市', '发展', '，', '越来越', '多', '人', '选择', '坐', '地铁', '上下班', '。'],
      '随着城市发展，越来越多人选择坐地铁上下班。Cùng với sự phát triển của thành phố, ngày càng nhiều người chọn đi tàu điện ngầm đi làm.',
    ),
    translation({
      prompt: 'Dịch sang tiếng Trung: “Chỉ cần chúng ta kiên trì luyện tập mỗi ngày, trình độ tiếng Trung chắc chắn sẽ được nâng cao.”',
      keywords: [
        { label: 'chỉ cần', any: ['只要'] },
        { label: 'mỗi ngày', any: ['每天', '天天'] },
        { label: 'kiên trì', any: ['坚持'] },
        { label: 'luyện tập', any: ['练习', '练'] },
        { label: 'trình độ', any: ['水平'] },
        { label: 'nâng cao', any: ['提高', '进步', '提升'] },
        { label: 'chắc chắn', any: ['一定', '肯定', '必定', '定会'] },
      ],
      patterns: [
        { label: 'Cấu trúc 只要…就…', parts: [['只要'], ['就']] },
        { label: 'Cụm từ 水平 + 提高/进步', parts: [['水平'], ['提高', '进步', '提升']] },
      ],
      minChars: 12,
      idealChars: 21,
      sampleAnswer: '只要我们每天坚持练习，汉语水平就一定会提高。',
      explanation: '只要…就… = chỉ cần… là…, diễn tả điều kiện đủ. 坚持 + động từ = kiên trì làm gì; 水平提高 = trình độ được nâng cao.',
    }),
    essay({
      prompt: 'Viết đoạn văn khoảng 80–100 chữ Hán về lợi ích và tác hại của mạng xã hội đối với giới trẻ. Nêu quan điểm của bạn và ít nhất hai lý do.',
      keywords: [
        { label: 'mạng xã hội', any: ['社交媒体', '社交网络', '社交软件', '网络交友', '网络', '网上', '微信', '抖音', '短视频'] },
        { label: 'lợi ích', any: ['方便', '交流', '联系', '信息', '学习', '分享', '认识', '开阔', '放松', '娱乐', '快乐'] },
        { label: 'tác hại', any: ['浪费时间', '沉迷', '依赖', '影响学习', '健康', '视力', '睡眠', '隐私', '虚假', '诈骗', '分心', '熬夜', '攀比', '孤独'] },
        { label: 'quan điểm / giải pháp', any: ['我认为', '我觉得', '在我看来', '应该', '合理', '正确', '关键', '取决于', '一方面', '另一方面', '总之', '因此', '只有', '只要'] },
      ],
      patterns: [
        { label: 'Cấu trúc 不但/一方面…而且/另一方面…', parts: [['不但', '不仅', '一方面', '既'], ['而且', '也', '又', '另一方面']] },
        { label: 'Cấu trúc 虽然…但是…', parts: [['虽然', '尽管'], ['但是', '但', '然而', '可是']] },
      ],
      connectors: ['首先', '其次', '此外', '另外', '一方面', '另一方面', '然而', '但是', '因此', '所以', '总之', '最后', '而且', '不仅', '只有', '只要'],
      minChars: 70,
      idealChars: 95,
      minSentences: 4,
      sampleAnswer: '我认为社交媒体对年轻人既有好处，也有坏处。一方面，它让朋友之间的交流更加方便，我们可以随时分享生活，也能从网上学到很多新知识。另一方面，过度依赖社交媒体不但会浪费时间，而且会影响学习和睡眠，甚至让人不愿意面对面交流。虽然社交媒体本身没有错，但是我们必须学会合理使用它。只有控制好使用时间，才能真正享受它带来的便利。',
      explanation: 'Bài mẫu nêu quan điểm ngay câu đầu, triển khai hai mặt lợi – hại với 一方面…另一方面… và 不但…而且…, sau đó dùng 虽然…但是… để chuyển ý và kết bằng giải pháp với 只有…才…',
    }),
  ],
};
